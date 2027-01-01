import { Router } from 'express';
import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';

import { User } from '../models/User';
import { requireUser, guard } from './auth';
import { modules, paths, quizzes } from '../catalog';

const router = Router();
const col = (name: string) => mongoose.connection.db!.collection<any>(name);
type ProfileChange = {
  id: string; mentorId: string; facultyName: string; college: string; bio: string; target: string;
  expectedRevision: number; status: 'Pending' | 'Approved' | 'Declined' | 'Cancelled';
};
type ProfileDocument = {
  profileChange?: ProfileChange;
  userId: string;
  profileRevision?: number;
  college?: string;
  bio?: string;
  target?: string;
  skills?: { id: string; name: string; key: string; evidence: string; level: number; status: string; reviewer?: string; revision?: number }[];
  assessments?: { id: string; skill: string; score: number; date: Date }[];
  completed?: string[];
  projects?: { id: string; title: string; description: string; url: string; created: Date; status?: 'Pending review' | 'Mentor reviewed' | 'Declined'; reviewer?: string }[];
  certifications?: { id: string; title: string; description: string; url: string; created: Date; status?: 'Pending review' | 'Mentor reviewed' | 'Declined'; reviewer?: string }[];
};
const profiles = () => mongoose.connection.db!.collection<ProfileDocument>('profiles');
const jobs = () => col('opportunities');
const applications = () => col('applications');
const mentorships = () => col('mentorships');
const posts = () => col('collaboration');
const clean = (value: unknown, max = 300) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const text = (value: unknown, max: number, required = false) => {
  if (typeof value !== 'string' || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) return null;
  const trimmed = value.trim();
  return required && !trimmed ? null : trimmed;
};
const validRevision = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const onlyFields = (body: unknown, fields: string[]) =>
  Boolean(body && typeof body === 'object' && !Array.isArray(body) && Object.keys(body).every(key => fields.includes(key)));
const validUrl = (value: string) => {
  if (!value) return true;
  if (/\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
};
const id = () => randomUUID();
const profile = async (userId: string): Promise<Omit<ProfileDocument, 'userId'>> => await profiles().findOne({ userId }, { projection: { _id: 0, userId: 0 } }) ||
  { target: '', college: '', bio: '', skills: [], projects: [], certifications: [], completed: [], assessments: [] };
const bad = (res: any, message: string, status = 400) => res.status(status).json({ message });
const role = (expected: string) => (_req: any, res: any, next: any) =>
  res.locals.user.role === expected ? next() : bad(res, 'This action is unavailable for your account type.', 403);
const duplicate = (error: unknown) => Boolean(error && typeof error === 'object' && 'code' in error && error.code === 11000);
async function ensureProfile(userId: string) {
  try {
    await profiles().updateOne({ userId }, { $setOnInsert: { userId } }, { upsert: true });
  } catch (error) {
    if (!duplicate(error)) throw error;
  }
}
const revisionFilter = (revision: number) => revision === 0 ? { $in: [0, null] } : revision;
function parseSkill(body: any, editing = false) {
  const fields = ['name', 'evidence', 'level', ...(editing ? ['expectedRevision'] : [])];
  if (!onlyFields(body, fields)) return null;
  const name = text(body.name, 100, true);
  const evidence = text(body.evidence, 1000, true);
  const level = body.level;
  if (name === null || evidence === null || !Number.isInteger(level) || level < 0 || level > 100) return null;
  return { name, key: name.toLowerCase(), evidence, level: level as number };
}
router.use(requireUser);
router.get('/dashboard', guard(async (_req,res) => {
  const user = res.locals.user;
  const student = user.role === 'student';
  const own = user.role === 'industry';
  const academic = user.role === 'academia';
  const jobList = await jobs().find(own ? { owner: user.id } : { active: true }, { projection: { _id: 0 } }).sort({ created: -1 }).toArray();
  const apps = await applications().find(student ? { studentId: user.id } : own ? { owner: user.id } : { studentId: '__none__' }, { projection: { _id: 0 } }).sort({ created: -1 }).toArray();
  const mentors = student || user.role === 'faculty' || academic ? await mentorships().find(student ? { studentId: user.id } : { facultyId: user.id }, { projection: { _id: 0 } }).toArray() : [];
  const mentees = user.role === 'faculty' || academic ? await Promise.all(mentors.filter(m => m.status === 'Accepted').map(async m => {
    const { profileChange, ...sharedProfile } = await profile(m.studentId);
    const assignedChange = user.role === 'faculty' && profileChange?.mentorId === m.id && profileChange.status === 'Pending' ? profileChange : undefined;
    return { ...m, profile: { ...sharedProfile, ...(assignedChange ? { profileChange: assignedChange } : {}) } };
  })) : [];
  res.json({ profile: student ? await profile(user.id) : null, jobs: jobList, applications: apps, mentors, mentees,
    adminStats: user.role === 'admin' ? { accounts: await User.countDocuments(), opportunities: await jobs().countDocuments({ active: true }), applications: await applications().countDocuments(), mentorships: await mentorships().countDocuments({ status: 'Accepted' }) } : null,
    nocRequests: user.role === 'faculty' ? await applications().find({ studentId: { $in: mentees.map(m => m.studentId) }, noc: { $ne: 'Not requested' }, nocFacultyId: user.id }, { projection: { _id: 0 } }).toArray() : [],
    modules, paths, quizzes: quizzes.map(q => ({ skill: q.skill, questions: q.questions.map(({ text, options }) => ({ text, options })) })),
    posts: student ? [] : await posts().find({}, { projection: { _id: 0 } }).sort({ created: -1 }).limit(100).toArray() });
}));
router.put('/profile', role('student'), guard(async (req,res) => {
  if (!onlyFields(req.body, ['college', 'bio', 'target', 'expectedRevision', 'mentorId'])) return bad(res, 'Enter valid profile details.');
  const college = text(req.body.college, 300);
  const bio = text(req.body.bio, 2000);
  const target = text(req.body.target, 150);
  const expected = req.body.expectedRevision;
  if (college === null || bio === null || target === null || (target && !paths.some(p => p.title === target)) ||
      (expected !== undefined && !validRevision(expected))) return bad(res, 'Enter valid profile details and choose a valid career target.');
  const userId = res.locals.user.id;
  await ensureProfile(userId);
  const current = await profile(userId);
  const revision = current.profileRevision ?? 0;
  if (expected !== undefined && expected !== revision) return bad(res, 'The profile has changed. Refresh before submitting.', 409);
  if (current.profileChange?.status === 'Pending') return bad(res, 'A profile change is already awaiting faculty approval.', 409);
  const initial = revision === 0 && !current.college && !current.bio && !current.target;
  const filter = { userId, profileRevision: revisionFilter(revision), 'profileChange.status': { $ne: 'Pending' } };
  if (initial) {
    const result = await profiles().updateOne(filter, { $set: { college, bio, target }, $inc: { profileRevision: 1 } });
    if (!result.matchedCount) return bad(res, 'The profile has changed. Refresh before saving.', 409);
    return res.json({ ok: true });
  }
  if (college === (current.college || '') && bio === (current.bio || '') && target === (current.target || '')) return bad(res, 'Enter at least one change.');
  if (typeof req.body.mentorId !== 'string') return bad(res, 'Choose an accepted faculty mentor.');
  const mentor = await mentorships().findOne({ id: req.body.mentorId, studentId: userId, facultyRole: { $ne: 'academia' }, status: 'Accepted' });
  if (!mentor) return bad(res, 'Choose an accepted faculty mentor.');
  const change: ProfileChange = { id: id(), mentorId: mentor.id, facultyName: mentor.facultyName, college, bio, target, expectedRevision: revision, status: 'Pending' };
  const result = await profiles().updateOne(filter, { $set: { profileChange: change } });
  if (!result.matchedCount) return bad(res, 'The profile changed or another request is pending. Refresh before submitting.', 409);
  res.json({ ok: true, status: 'Pending' });
}));
router.delete('/profile-change', role('student'), guard(async (_req,res) => {
  const result = await profiles().updateOne({ userId: res.locals.user.id, 'profileChange.status': 'Pending' }, { $set: { 'profileChange.status': 'Cancelled' } });
  if (!result.matchedCount) return bad(res, 'No pending profile change.', 404);
  res.json({ ok: true });
}));
router.patch('/mentorships/:id/profile-change', role('faculty'), guard(async (req,res) => {
  if (!onlyFields(req.body, ['requestId','status']) || typeof req.body.requestId !== 'string' || !['Approved','Declined'].includes(req.body.status)) return bad(res, 'Choose a valid profile change response.');
  const mentor = await mentorships().findOne({ id: req.params.id, facultyId: res.locals.user.id, status: 'Accepted' });
  if (!mentor) return bad(res, 'Mentorship not found.', 404);
  const current = await profile(mentor.studentId);
  const change = current.profileChange;
  if (!change || change.id !== req.body.requestId || change.mentorId !== mentor.id || change.status !== 'Pending') return bad(res, 'Profile change request unavailable.', 404);
  const filter = { userId: mentor.studentId, profileRevision: revisionFilter(change.expectedRevision), 'profileChange.id': change.id, 'profileChange.mentorId': mentor.id, 'profileChange.status': 'Pending' };
  const approved = req.body.status === 'Approved';
  const result = await profiles().updateOne(filter, approved ? { $set: { college: change.college, bio: change.bio, target: change.target, 'profileChange.status': 'Approved' }, $inc: { profileRevision: 1 } } : { $set: { 'profileChange.status': 'Declined' } });
  if (!result.matchedCount) return bad(res, 'The profile changed or the request was already resolved.', 409);
  res.json({ ok: true });
}));
router.post('/skills', role('student'), guard(async (req,res) => {
  const skill = parseSkill(req.body);
  if (!skill) return bad(res, 'Enter a skill, evidence and an integer level from 0 to 100.');
  const userId = res.locals.user.id;
  await ensureProfile(userId);
  const result = await profiles().updateOne({ userId, 'skills.key': { $ne: skill.key } },
    { $push: { skills: { id: id(), ...skill, status: 'Self-reported', revision: 0 } } });
  if (!result.modifiedCount) return bad(res, 'This skill is already on your profile.', 409);
  res.json({ ok: true });
}));
router.put('/skills/:id', role('student'), guard(async (req, res) => {
  const skill = parseSkill(req.body, true);
  const expected = req.body?.expectedRevision;
  if (!skill || !validRevision(expected)) return bad(res, 'Enter valid skill details and refresh the skill before editing.');
  const userId = res.locals.user.id;
  const existing = (await profile(userId)).skills?.find(item => item.id === req.params.id);
  if (!existing) return bad(res, 'Skill not found.', 404);
  if ((existing.revision ?? 0) !== expected) return bad(res, 'The skill changed in another session. Close the editor and review the latest skill.', 409);
  if (existing.name === skill.name && existing.evidence === skill.evidence && existing.level === skill.level) return res.json({ ok: true });
  const result = await profiles().updateOne({
    userId,
    $and: [
      { skills: { $elemMatch: { id: req.params.id, revision: revisionFilter(expected) } } },
      { skills: { $not: { $elemMatch: { id: { $ne: req.params.id }, key: skill.key } } } },
    ],
  }, {
    $set: {
      'skills.$[item].name': skill.name, 'skills.$[item].key': skill.key,
      'skills.$[item].evidence': skill.evidence, 'skills.$[item].level': skill.level,
      'skills.$[item].status': 'Self-reported', 'skills.$[item].revision': expected + 1,
    },
    $unset: { 'skills.$[item].reviewer': '' },
  }, { arrayFilters: [{ 'item.id': req.params.id }] });
  if (!result.matchedCount) return bad(res, 'The skill changed in another session or this name is already in your profile.', 409);
  res.json({ ok: true });
}));
router.post('/assessment', role('student'), guard(async (req,res) => {
  if (!onlyFields(req.body, ['skill', 'answers'])) return bad(res, 'Answer every question.');
  const quiz = quizzes.find(q => q.skill === req.body?.skill);
  const answers = req.body?.answers;
  if (!quiz || !Array.isArray(answers) || answers.length !== quiz.questions.length || answers.some((a,i) => !Number.isInteger(a) || a < 0 || a >= quiz.questions[i].options.length)) return bad(res, 'Answer every question.');
  const score = Math.round(100 * quiz.questions.filter((q,i) => q.correct === answers[i]).length / quiz.questions.length);
  await ensureProfile(res.locals.user.id);
  await profiles().updateOne({ userId: res.locals.user.id }, { $push: { assessments: { id: id(), skill: quiz.skill, score, date: new Date() } } });
  res.json({ score });
}));
router.post('/learning/:id', role('student'), guard(async (req,res) => {
  if (!modules.some(m => m.id === req.params.id)) return bad(res, 'Unknown learning module.', 404);
  await ensureProfile(res.locals.user.id);
  await profiles().updateOne({ userId: res.locals.user.id }, { $addToSet: { completed: req.params.id } });
  res.json({ ok: true });
}));
router.post('/portfolio/:kind', role('student'), guard(async (req,res) => {
  const kind = req.params.kind;
  if (kind !== 'projects' && kind !== 'certifications') return bad(res, 'Unknown portfolio section.', 404);
  if (!onlyFields(req.body, ['title', 'description', 'url'])) return bad(res, 'Enter a title, description and optional HTTP(S) URL.');
  const title = text(req.body.title, 150, true);
  const description = text(req.body.description, 1500, true);
  const url = req.body.url === undefined ? '' : text(req.body.url, 500);
  if (title === null || description === null || url === null || !validUrl(url)) return bad(res, 'Enter a title, description and optional valid HTTP(S) URL.');
  await ensureProfile(res.locals.user.id);
  await profiles().updateOne({ userId: res.locals.user.id }, { $push: { [kind]: { id: id(), title, description, url, created: new Date(), status: 'Pending review' } } });
  res.json({ ok: true });
}));
router.post('/jobs', role('industry'), guard(async (req,res) => {
  const title = clean(req.body?.title, 150), company = clean(req.body?.company, 150), description = clean(req.body?.description, 2000);
  const type = clean(req.body?.type);
  if (!title || !company || !description || !['Internship','Job','Project','Training'].includes(type)) return bad(res, 'Enter the title, organization, description and category.');
  const skills = clean(req.body?.skills, 600).split(',').map(s => s.trim()).filter(Boolean).slice(0,20);
  await jobs().insertOne({ id: id(), owner: res.locals.user.id, title, company, description, type, skills, location: clean(req.body?.location), compensation: clean(req.body?.compensation), active: true, created: new Date() });
  res.status(201).json({ ok: true });
}));
router.post('/jobs/:id/close', role('industry'), guard(async (req,res) => {
  const result = await jobs().updateOne({ id: req.params.id, owner: res.locals.user.id }, { $set: { active: false } });
  if (!result.matchedCount) return bad(res, 'Opportunity not found.', 404);
  res.json({ ok: true });
}));
router.post('/jobs/:id/apply', role('student'), guard(async (req,res) => {
  const job = await jobs().findOne({ id: req.params.id, active: true });
  if (!job) return bad(res, 'Opportunity is no longer open.', 404);
  const user = res.locals.user;
  try {
    await applications().insertOne({ id: id(), jobId: job.id, owner: job.owner, studentId: user.id, studentName: user.name, studentEmail: user.email, title: job.title, company: job.company, status: 'Applied', created: new Date(), noc: 'Not requested' });
  } catch (error: any) {
    if (error.code === 11000) return bad(res, 'You have already applied.', 409);
    throw error;
  }
  res.status(201).json({ ok: true });
}));
router.patch('/applications/:id', role('industry'), guard(async (req,res) => {
  const status = req.body?.status;
  if (!['Applied','Under Review','Shortlisted','Interview Scheduled','Offer Extended','Rejected'].includes(status)) return bad(res, 'Invalid status.');
  const result = await applications().updateOne({ id: req.params.id, owner: res.locals.user.id }, { $set: { status } });
  if (!result.matchedCount) return bad(res, 'Application not found.', 404);
  if (status === 'Rejected') {
    await applications().updateOne({ id: req.params.id, owner: res.locals.user.id, noc: 'Pending' },
      { $set: { noc: 'Not requested' }, $unset: { nocFacultyId: '' } });
  }
  res.json({ ok: true });
}));
router.post('/mentorships', role('student'), guard(async (req,res) => {
  const email = text(req.body?.email, 254, true);
  if (!onlyFields(req.body, ['email']) || email === null || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'Enter a valid faculty or academic account email.');
  const faculty = await User.findOne({ email: email.toLowerCase(), role: { $in: ['faculty','academia'] } }).select('name role');
  if (!faculty) return bad(res, 'Faculty account not found.', 404);
  const user = res.locals.user;
  const facultyId = String(faculty._id);
  await mentorships().updateOne({ studentId: user.id, facultyId }, { $setOnInsert: { id: id(), studentName: user.name, facultyName: faculty.name, facultyRole: faculty.role, status: 'Pending' } }, { upsert: true });
  res.json({ ok: true });
}));
router.patch('/mentorships/:id', (_req,res,next)=>['faculty','academia'].includes(res.locals.user.role)?next():bad(res,'Unavailable for this account type.',403), guard(async (req,res) => {
  const status = req.body?.status;
  if (!['Accepted','Declined'].includes(status)) return bad(res, 'Invalid response.');
  const result = await mentorships().updateOne({ id: req.params.id, facultyId: res.locals.user.id, status: 'Pending' }, { $set: { status } });
  if (!result.matchedCount) return bad(res, 'Mentorship request not found.', 404);
  res.json({ ok: true });
}));
router.delete('/mentorships/:id', role('student'), guard(async (req,res) => {
  const mentor = await mentorships().findOneAndDelete({ id: req.params.id, studentId: res.locals.user.id });
  if (!mentor) return bad(res, 'Mentorship not found.', 404);
  await profiles().updateOne({ userId: res.locals.user.id, 'profileChange.mentorId': mentor.id, 'profileChange.status': 'Pending' }, { $set: { 'profileChange.status': 'Cancelled' } });
  await applications().updateMany({ studentId: res.locals.user.id, nocFacultyId: mentor.facultyId, noc: 'Pending' },
    { $set: { noc: 'Not requested' }, $unset: { nocFacultyId: '' } });
  res.json({ ok: true });
}));
router.post('/mentorships/:id/review', role('faculty'), guard(async (req,res) => {
  const expected = req.body?.expectedRevision;
  if (!onlyFields(req.body, ['skillId', 'expectedRevision']) || typeof req.body?.skillId !== 'string' || !validRevision(expected)) return bad(res, 'Select a valid skill and refresh its current evidence.');
  const mentor = await mentorships().findOne({ id: req.params.id, facultyId: res.locals.user.id, status: 'Accepted' });
  if (!mentor) return bad(res, 'Mentorship not found.', 404);
  const result = await profiles().updateOne({ userId: mentor.studentId, skills: { $elemMatch: {
    id: req.body.skillId, status: 'Self-reported', revision: revisionFilter(expected)
  } } }, { $set: { 'skills.$.status': 'Mentor reviewed', 'skills.$.reviewer': res.locals.user.name } });
  if (!result.matchedCount) return bad(res, 'The skill has changed or was already reviewed. Refresh before reviewing.', 409);
  res.json({ ok: true });
}));
router.patch('/mentorships/:id/portfolio-review', role('faculty'), guard(async (req,res) => {
  const { kind, entryId, status } = req.body || {};
  if (!onlyFields(req.body, ['kind','entryId','status']) || !['projects','certifications'].includes(kind) || typeof entryId !== 'string' || !['Mentor reviewed','Declined'].includes(status)) return bad(res, 'Choose a valid portfolio review.');
  const mentor = await mentorships().findOne({ id: req.params.id, facultyId: res.locals.user.id, status: 'Accepted' });
  if (!mentor) return bad(res, 'Mentorship not found.', 404);
  const result = await profiles().updateOne({ userId: mentor.studentId, [kind]: { $elemMatch: { id: entryId, status: 'Pending review' } } }, { $set: { [kind + '.$.status']: status, [kind + '.$.reviewer']: res.locals.user.name } });
  if (!result.matchedCount) return bad(res, 'The portfolio entry was already reviewed or is unavailable.', 409);
  res.json({ ok: true });
}));
router.post('/collaboration', guard(async (req,res) => {
  if (!['faculty','industry','academia'].includes(res.locals.user.role)) return bad(res, 'Faculty, academia and industry accounts can publish collaboration notices.', 403);
  const title = clean(req.body?.title, 150), description = clean(req.body?.description, 2000);
  if (!title || !description) return bad(res, 'Enter a title and description.');
  await posts().insertOne({ id: id(), title, description, author: res.locals.user.name, role: res.locals.user.role, created: new Date() });
  res.json({ ok: true });
}));
router.post('/applications/:id/noc', role('student'), guard(async (req,res) => {
  if (!onlyFields(req.body, ['mentorId']) || typeof req.body?.mentorId !== 'string') return bad(res, 'Select an accepted mentor.');
  const mentor = await mentorships().findOne({ id: req.body?.mentorId, studentId: res.locals.user.id, status: 'Accepted', facultyRole: { $ne: 'academia' } });
  if (!mentor) return bad(res, 'Select an accepted mentor.');
  const result = await applications().updateOne({ id: req.params.id, studentId: res.locals.user.id, status: { $ne: 'Rejected' }, noc: 'Not requested' }, { $set: { noc: 'Pending', nocFacultyId: mentor.facultyId } });
  if (!result.matchedCount) return bad(res, 'Application unavailable or already requested.', 404);
  res.json({ ok: true });
}));
router.patch('/applications/:id/noc', role('faculty'), guard(async (req,res) => {
  const status = req.body?.status;
  if (!['Approved','Declined'].includes(status)) return bad(res, 'Invalid response.');
  const entry = await applications().findOne({ id: req.params.id, nocFacultyId: res.locals.user.id, status: { $ne: 'Rejected' }, noc: 'Pending' });
  if (!entry || !await mentorships().findOne({ studentId: entry.studentId, facultyId: res.locals.user.id, status: 'Accepted' })) return bad(res, 'Request unavailable.', 404);
  const result = await applications().updateOne({ id: entry.id, noc: 'Pending', status: { $ne: 'Rejected' }, nocFacultyId: res.locals.user.id }, { $set: { noc: status } });
  if (!result.matchedCount) return bad(res, 'Request unavailable.', 404);
  res.json({ ok: true });
}));
const advisorLimits = new Map<string, number>();
router.post('/advisor', role('student'), guard(async (req,res) => {
  const message = text(req.body?.message, 1000, true);
  if (!onlyFields(req.body, ['message']) || message === null) return bad(res, 'Enter a question of up to 1000 characters.');
  const userId = res.locals.user.id;
  const now = Date.now();
  for (const [key, timestamp] of advisorLimits) if (now - timestamp > 30_000) advisorLimits.delete(key);
  if (advisorLimits.has(userId)) return bad(res, 'Please wait before sending another question.', 429);
  advisorLimits.set(userId, now);
  const student = await profile(userId);
  const skills = (student.skills || []).map(s => ({ name: s.name, level: s.level, status: s.status }));
  const target = paths.find(p => p.title === student.target);
  const gaps = target?.skills.filter(name => !skills.some(s => s.name.toLowerCase() === name.toLowerCase() && s.level >= 70)) || [];
  let reply = target ? gaps.length ? 'Your selected target is ' + target.title + '. Consider practicing ' + gaps.join(', ') + '. Explore Learning for relevant resources, then record evidence of your work.' : 'Your self-assessed skills meet the current learning targets for ' + target.title + '. Add project evidence and complete practice assessments to build your profile.' : 'Choose a career target in Overview, record your current skills and take practice assessments. Your Skill Gap page will then compare your record with the selected learning targets.';
  const question = message.toLowerCase();
  if (/job|internship|apply|application/.test(question)) {
    const active = await jobs().countDocuments({ active: true });
    const submitted = await applications().countDocuments({ studentId: userId });
    reply = 'There are ' + active + ' open listings and you have submitted ' + submitted + ' applications. Open Opportunities to review required skills and apply, or Applications to track your current submissions.';
  } else if (/portfolio|project|resume|certificate/.test(question)) {
    reply = 'Your portfolio contains ' + (student.projects?.length || 0) + ' projects and ' + (student.certifications?.length || 0) + ' certifications. Add descriptions, relevant evidence links and outcomes from your own work.';
  } else if (/learn|course|training|module/.test(question)) {
    const remaining = modules.filter(m => !(student.completed || []).includes(m.id));
    const relevant = remaining.filter(m => gaps.includes(m.skill));
    reply = 'You have ' + remaining.length + ' unfinished learning modules. ' + (relevant.length ? 'Start with ' + relevant.map(m => m.title).join(', ') + '.' : 'Choose a module in Learning that supports your career target.');
  }
  res.json({ reply, source: 'Profile-based guidance' });
}));
export async function initData() {
  await profiles().createIndex({ userId: 1 }, { unique: true });
  await applications().createIndex({ jobId: 1, studentId: 1 }, { unique: true });
  await mentorships().createIndex({ studentId: 1, facultyId: 1 }, { unique: true });
  await jobs().createIndex({ id: 1 }, { unique: true });
}
export default router;










