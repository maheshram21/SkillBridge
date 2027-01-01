import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, BriefcaseBusiness, Check, CheckCircle2, ClipboardList,
  ExternalLink, FileBadge, GraduationCap, LayoutDashboard, LogOut, Menu, Pencil, Plus,
  Search, Target, TrendingUp, UserRound, UsersRound, X,
} from 'lucide-react';
import { Brand } from '../common/Brand';
import { api, ApiError } from '../../lib/workspaceApi';
import type { Dashboard, Profile, Skill, User } from '../../types/workspace';
import './StudentPortal.css';

type StudentView = 'overview' | 'skills' | 'gap' | 'learning' | 'opportunities' | 'applications' | 'portfolio' | 'profile' | 'mentorship';
type Quiz = Dashboard['quizzes'][number];
type Action = (url: string, body?: unknown, method?: string, message?: string) => Promise<boolean>;
type Editor =
  | { kind: 'profile'; profile: Profile }
  | { kind: 'skill'; skill?: Skill }
  | { kind: 'entry'; collection: 'projects' | 'certifications' }
  | { kind: 'mentor' }
  | { kind: 'removeMentor'; id: string; name: string }
  | { kind: 'quiz'; quiz: Quiz };

interface StudentPortalProps {
  user: User;
  data: Dashboard;
  view: string;
  busy: boolean;
  notice: string;
  error: string;
  onNavigate: (view: string) => void;
  onAction: Action;
  onClearFeedback: () => void;
  onRefresh: () => Promise<void>;
  onLogout: () => Promise<void>;
  onSessionExpired: () => void;
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, description: 'Your career profile and activity in one place.' },
  { id: 'opportunities', label: 'Explore opportunities', icon: BriefcaseBusiness, description: 'Find relevant internships, jobs, projects and training.' },
  { id: 'applications', label: 'My applications', icon: ClipboardList, description: 'Track your applications and academic approvals.' },
  { id: 'skills', label: 'My skills', icon: TrendingUp, description: 'Record your strengths, evidence and practice assessments.' },
  { id: 'gap', label: 'Skill gap', icon: Target, description: 'Compare your current skills with your career target.' },
  { id: 'learning', label: 'Learning', icon: BookOpen, description: 'Build the skills that matter for your next step.' },
  { id: 'portfolio', label: 'Portfolio', icon: FileBadge, description: 'Manage your projects and certifications.' },
  { id: 'mentorship', label: 'Faculty & reviews', icon: UsersRound, description: 'Manage academic mentorship, reviews and career guidance.' },
  { id: 'profile', label: 'Profile settings', icon: UserRound, description: 'View your personal information and submit changes for faculty approval.' },
] as const;

const statusTone = (status: string) => {
  if (['Mentor reviewed', 'Accepted', 'Approved', 'Shortlisted', 'Offer Extended', 'Completed'].includes(status)) return 'positive';
  if (['Pending', 'Pending review', 'Self-reported', 'Under Review', 'Interview Scheduled', 'Needs practice'].includes(status)) return 'warning';
  if (['Rejected', 'Declined'].includes(status)) return 'negative';
  return 'neutral';
};
const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};
const normalize = (value: string) => value.trim().toLowerCase();

function Badge({ children, tone = 'neutral' }: React.PropsWithChildren<{ tone?: string }>) {
  return <span className={'sw-badge sw-badge-' + tone}>{children}</span>;
}
function Empty({ children }: React.PropsWithChildren) {
  return <div className="sw-empty">{children}</div>;
}
function PanelTitle({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return <div className="sw-panel-title"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>;
}
function Meter({ value, label }: { value: number; label: string }) {
  const bounded = Math.max(0, Math.min(100, value));
  return <div className="sw-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={bounded}><span style={{ width: bounded + '%' }} /></div>;
}
function SafeLink({ href, children }: React.PropsWithChildren<{ href: string }>) {
  try {
    const url = new URL(href);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) return null;
    return <a className="sw-text-link" href={url.href} target="_blank" rel="noopener noreferrer">{children}<ExternalLink size={15} aria-hidden="true" /></a>;
  } catch { return null; }
}

function Dialog({ title, description, busy, onClose, children, drawer = false }: React.PropsWithChildren<{
  title: string; description?: string; busy?: boolean; onClose: () => void; drawer?: boolean;
}>) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const node = ref.current;
    node?.showModal();
    return () => { if (node?.open) node.close(); };
  }, []);
  return <dialog ref={ref} className={drawer ? 'sw-drawer sw-dialog' : 'sw-dialog'} aria-labelledby={heading}
    onCancel={event => { event.preventDefault(); if (!busy) onClose(); }}>
    <div className="sw-dialog-body">
      <div className="sw-panel-title"><div><h2 id={heading}>{title}</h2>{description && <p>{description}</p>}</div>
        <button type="button" className="sw-icon-button" onClick={onClose} disabled={busy} aria-label="Close"><X size={21} /></button>
      </div>
      {children}
    </div>
  </dialog>;
}
function TextField({ label, name, value = '', type = 'text', required = false, maxLength, min, max, placeholder }: {
  label: string; name: string; value?: string | number; type?: string; required?: boolean; maxLength?: number;
  min?: number; max?: number; placeholder?: string;
}) {
  return <label className="sw-field"><span>{label}</span><input name={name} type={type} defaultValue={value} required={required}
    maxLength={maxLength} min={min} max={max} step={type === 'number' ? 1 : undefined} placeholder={placeholder} /></label>;
}
function TextArea({ label, name, value = '', required = false, maxLength, placeholder }: {
  label: string; name: string; value?: string; required?: boolean; maxLength?: number; placeholder?: string;
}) {
  return <label className="sw-field"><span>{label}</span><textarea name={name} defaultValue={value} rows={4} required={required} maxLength={maxLength} placeholder={placeholder} /></label>;
}
function EditForm({ children, busy, onSave, onCancel, saveLabel = 'Save changes' }: React.PropsWithChildren<{
  busy: boolean; onSave: (values: Record<string, string>) => Promise<boolean>; onCancel: () => void; saveLabel?: string;
}>) {
  const [failed, setFailed] = useState(false);
  return <form className="sw-form" onSubmit={async event => {
    event.preventDefault();
    setFailed(false);
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (!(await onSave(values))) setFailed(true);
  }}>
    {children}
    {failed && <p className="sw-alert sw-alert-error" role="alert">Your entered values are still here. Please check the error and try again.</p>}
    <div className="sw-form-actions"><button type="button" className="sw-button sw-secondary" disabled={busy} onClick={onCancel}>Cancel</button>
      <button type="submit" className="sw-button sw-primary" disabled={busy}>{busy ? 'Saving…' : saveLabel}</button></div>
  </form>;
}
function CareerProfile({ profile, user, onEdit }: { profile: Profile; user: User; onEdit: () => void }) {
  return <section className="sw-panel sw-profile">
    <PanelTitle title="Career profile" description="The information you have shared for your career journey."
      action={<button className="sw-button sw-secondary" onClick={onEdit} disabled={profile.profileChange?.status === 'Pending'}><Pencil size={16} aria-hidden="true" /> {profile.profileChange?.status === 'Pending' ? 'Awaiting approval' : (!profile.profileRevision && !profile.college && !profile.bio && !profile.target ? 'Complete profile' : 'Manage profile')}</button>} />
    <div className="sw-profile-identity"><div className="sw-profile-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</div>
      <div><h3>{user.name}</h3><p>{user.email}</p></div></div>
    <dl className="sw-profile-details">
      <div><dt>Institution</dt><dd>{profile.college || 'Not added yet'}</dd></div>
      <div><dt>Career target</dt><dd>{profile.target || 'Choose a career target'}</dd></div>
      <div className="sw-profile-about"><dt>About you</dt><dd>{profile.bio || 'Add a brief introduction about your interests and career goals.'}</dd></div>
    </dl>
  </section>;
}

function PracticeQuiz({ quiz, onClose, onRefresh, onSessionExpired }: { quiz: Quiz; onClose: () => void; onRefresh: () => Promise<void>; onSessionExpired: () => void }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <Dialog title={quiz.skill + ' practice assessment'} description="Answer each question to receive a practice score."
    busy={busy} onClose={onClose}>
    {result !== null ? <div className="sw-assessment-result"><CheckCircle2 size={34} aria-hidden="true" /><h3>{result}%</h3><p>Practice score saved to your record.</p><button className="sw-button sw-primary" onClick={onClose}>Done</button></div> :
      <form className="sw-form" onSubmit={async event => {
        event.preventDefault(); setBusy(true); setError('');
        try {
          const response = await api<{ score: number }>('/api/data/assessment', 'POST', { skill: quiz.skill, answers });
          setResult(response.score); await onRefresh();
        } catch (err) {
          setError((err as Error).message);
          if (err instanceof ApiError && err.status === 401) onSessionExpired();
        } finally { setBusy(false); }
      }}>
        {quiz.questions.map((question, i) => <fieldset className="sw-quiz-question" key={question.text}>
          <legend>{i + 1}. {question.text}</legend>{question.options.map((option, j) => <label className="sw-quiz-option" key={option}>
            <input type="radio" name={'question-' + i} checked={answers[i] === j} required onChange={() => {
              setAnswers(previous => { const next = [...previous]; next[i] = j; return next; });
            }} /><span>{option}</span></label>)}
        </fieldset>)}
        {error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
        <div className="sw-form-actions"><button type="button" className="sw-button sw-secondary" disabled={busy} onClick={onClose}>Cancel</button>
          <button type="submit" className="sw-button sw-primary" disabled={busy || quiz.questions.some((_, i) => answers[i] === undefined)}>{busy ? 'Submitting…' : 'Submit answers'}</button></div>
      </form>}
  </Dialog>;
}

export function StudentPortal({ user, data, view, busy, error, notice, onNavigate, onAction, onRefresh, onLogout, onSessionExpired, onClearFeedback }: StudentPortalProps) {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [advisorQuestion, setAdvisorQuestion] = useState('');
  const [advisorReply, setAdvisorReply] = useState('');
  const [advisorBusy, setAdvisorBusy] = useState(false);
  const [advisorError, setAdvisorError] = useState('');
  const profile = data.profile || {};
  const skills = profile.skills || [];
  const completed = profile.completed || [];
  const target = data.paths.find(path => path.title === profile.target);
  const scoreFor = (name: string) => skills.find(skill => normalize(skill.name) === normalize(name))?.level ?? 0;
  const missing = target?.skills.filter(name => scoreFor(name) < 70) || [];
  const metCount = target ? target.skills.length - missing.length : 0;
  const activeView = (navItems.some(item => item.id === view) ? view : 'overview') as StudentView;
  const current = navItems.find(item => item.id === activeView)!;
  const applied = new Set(data.applications.map(application => application.jobId));
  const openings = data.jobs.filter(job => job.active);
  const available = openings.filter(job => !applied.has(job.id));
  const initialProfile = !profile.profileRevision && !profile.college && !profile.bio && !profile.target;
  const acceptedFaculty = data.mentors.filter(mentor => mentor.status === 'Accepted' && mentor.facultyRole !== 'academia');
  const openEditor = (next: Editor) => { onClearFeedback(); setEditor(next); };
  const closeEditor = () => { setEditor(null); onClearFeedback(); };
  const go = (next: StudentView) => { setMobileOpen(false); setSearch(''); setCategory('All'); onNavigate(next); window.scrollTo(0, 0); };
  const saveAndClose = async (url: string, body: unknown, method = 'POST', message?: string) => {
    const saved = await onAction(url, body, method, message);
    if (saved) setEditor(null);
    return saved;
  };

  const navigation = <nav className="sw-navigation" aria-label="Student navigation">
    {navItems.map(({ id, label, icon: Icon }) => <button type="button" onClick={() => go(id)} key={id}
      aria-current={activeView === id ? 'page' : undefined} className={activeView === id ? 'sw-nav-item sw-nav-active' : 'sw-nav-item'}>
      <Icon size={20} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span>
    </button>)}
  </nav>;

  const editProfile = () => go('profile');
  const manageProfile = () => openEditor({ kind: 'profile', profile });
  const career = <CareerProfile profile={profile} user={user} onEdit={manageProfile} />;
  const mentorPanel = <section className="sw-panel">
    <PanelTitle title="Mentorship" description="Connect with faculty and academic advisers." action={<button className="sw-button sw-secondary" onClick={() => openEditor({ kind: 'mentor' })}><Plus size={17} aria-hidden="true" /> Request</button>} />
    {data.mentors.length ? <div className="sw-list">{data.mentors.map(mentor => <div className="sw-list-row" key={mentor.id}>
      <span className="sw-list-icon"><UsersRound size={19} aria-hidden="true" /></span>
      <div className="sw-list-copy"><strong>{mentor.facultyName}</strong><p>{mentor.facultyRole === 'academia' ? 'Academic account' : 'Faculty mentor'}</p></div>
      <Badge tone={statusTone(mentor.status)}>{mentor.status}</Badge>
      <button className="sw-text-button" onClick={() => openEditor({ kind: 'removeMentor', id: mentor.id, name: mentor.facultyName })} disabled={busy}>Remove<span className="sr-only"> {mentor.facultyName}</span></button>
    </div>)}</div> : <Empty>Request mentorship using a faculty or academic account email.</Empty>}
  </section>;
  const advisorPanel = <section className="sw-panel">
    <PanelTitle title="Career advisor" description="Get guidance based on your recorded skills and career target." />
    <form className="sw-form" onSubmit={async event => {
      event.preventDefault(); setAdvisorBusy(true); setAdvisorError('');
      try {
        const result = await api<{ reply: string }>('/api/data/advisor', 'POST', { message: advisorQuestion });
        setAdvisorReply(result.reply);
      } catch (err) {
        setAdvisorError((err as Error).message);
        if (err instanceof ApiError && err.status === 401) onSessionExpired();
      } finally { setAdvisorBusy(false); }
    }}>
      <label className="sw-field"><span>Your question</span><textarea value={advisorQuestion} onChange={event => setAdvisorQuestion(event.target.value)}
        maxLength={1000} required rows={3} placeholder="What should I learn next?" /></label>
      <button className="sw-button sw-primary sw-fit" disabled={advisorBusy}>{advisorBusy ? 'Preparing guidance…' : 'Ask advisor'} <ArrowRight size={16} aria-hidden="true" /></button>
    </form>
    {advisorError && <p className="sw-alert sw-alert-error" role="alert">{advisorError}</p>}
    {advisorReply && <div className="sw-advice" role="status"><strong>Profile-based guidance</strong><p>{advisorReply}</p></div>}
  </section>;

  function overview() {
    const interviews = data.applications.filter(application => ['Shortlisted', 'Interview Scheduled', 'Offer Extended'].includes(application.status)).length;
    const pendingSkills = skills.filter(skill => skill.status === 'Self-reported');
    const reviewedSkills = skills.filter(skill => skill.status === 'Mentor reviewed');
    const activeMentors = data.mentors.filter(mentor => mentor.status === 'Accepted');
    const metrics = [
      { label: 'Available openings', value: available.length, detail: 'Available to explore', icon: BriefcaseBusiness, dest: 'opportunities' },
      { label: 'Applications submitted', value: data.applications.length, detail: 'Track your progress', icon: ClipboardList, dest: 'applications' },
      { label: 'Shortlisted or later', value: interviews, detail: 'Recruitment milestones', icon: TrendingUp, dest: 'applications' },
    ] as const;
    return <>
      <div className="sw-dashboard-intro">
        <div><p className="sw-eyebrow">Your career workspace</p><h2>Find your next opportunity.</h2><p>{target ? target.title : 'Explore relevant openings and follow your applications.'}</p></div>
        <button className="sw-button sw-primary" onClick={() => go('opportunities')}>Explore opportunities <ArrowRight size={16}/></button>
      </div>
      <div className="sw-metric-grid">{metrics.map(({ label, value, detail, icon: Icon, dest }) =>
        <button key={label} className="sw-metric" onClick={() => go(dest)}><span className="sw-metric-top"><span>{label}</span><Icon size={19} aria-hidden="true" /></span>
          <strong>{value}</strong><span className="sw-metric-bottom"><span>{detail}</span><ArrowRight size={16} aria-hidden="true" /></span></button>)}</div>
      <div className="sw-dashboard-columns">
        <section className="sw-panel sw-dashboard-section">
          <PanelTitle title="Latest openings" action={<button className="sw-text-button sw-with-arrow" onClick={() => go('opportunities')}>View all <ArrowRight size={15}/></button>}/>
          {available.length ? <div className="sw-dashboard-list">{available.slice(0, 5).map(job => {
            const required = job.skills || [];
            const match = required.length ? Math.round(100 * required.filter(name => scoreFor(name) >= 70).length / required.length) : null;
            return <button type="button" className="sw-opening-row" key={job.id} onClick={() => { go('opportunities'); setSearch(job.title); }}>
              <span className="sw-company-mark" aria-hidden="true">{job.company.trim().charAt(0).toUpperCase() || 'J'}</span>
              <span className="sw-row-copy"><strong>{job.title}</strong><small>{job.company}{job.location ? ' · ' + job.location : ''}</small></span>
              <span className="sw-row-end"><Badge>{job.type}</Badge>{match !== null && <small>{match}% skill match</small>}</span><ArrowRight size={16} aria-hidden="true"/>
            </button>;
          })}</div> : <Empty>No new openings available right now. Check back soon.</Empty>}
        </section>
        <section className="sw-panel sw-dashboard-section">
          <PanelTitle title="My applications" action={<button className="sw-text-button sw-with-arrow" onClick={() => go('applications')}>View all <ArrowRight size={15}/></button>}/>
          {data.applications.length ? <div className="sw-dashboard-list">{data.applications.slice(0, 5).map(application =>
            <button type="button" key={application.id} className="sw-opening-row" onClick={() => go('applications')}>
              <span className="sw-company-mark" aria-hidden="true">{application.company.trim().charAt(0).toUpperCase() || 'A'}</span>
              <span className="sw-row-copy"><strong>{application.title}</strong><small>{application.company} · {formatDate(application.created)}</small></span>
              <Badge tone={statusTone(application.status)}>{application.status}</Badge><ArrowRight size={16} aria-hidden="true"/>
            </button>)}</div> : <Empty><p>Once you apply, your status will appear here.</p><button className="sw-text-button" onClick={() => go('opportunities')}>Browse openings</button></Empty>}
        </section>
      </div>
      <div className="sw-dashboard-columns sw-dashboard-secondary">
        <section className="sw-panel sw-dashboard-section">
          <PanelTitle title="Skill review activity" action={<button className="sw-text-button sw-with-arrow" onClick={() => go('skills')}>My skills <ArrowRight size={15}/></button>}/>
          <div className="sw-review-summary"><span><strong>{reviewedSkills.length}</strong> Faculty reviewed</span><span><strong>{pendingSkills.length}</strong> Awaiting review</span></div>
          {skills.length ? <div className="sw-dashboard-list">{[...pendingSkills, ...reviewedSkills].slice(0, 4).map(skill =>
            <div key={skill.id} className="sw-review-row"><span>{skill.name}</span><Badge tone={statusTone(skill.status)}>{skill.status === 'Self-reported' ? 'Awaiting review' : skill.status}</Badge></div>)}</div> : <p className="sw-subtle">Your skill review activity will appear here.</p>}
        </section>
        <section className="sw-panel sw-dashboard-section">
          <PanelTitle title="Faculty & mentorship" action={<button className="sw-text-button sw-with-arrow" onClick={() => go('mentorship')}>Manage <ArrowRight size={15}/></button>}/>
          {activeMentors.length ? <div className="sw-dashboard-list">{activeMentors.slice(0, 3).map(mentor => <div className="sw-review-row" key={mentor.id}><span>{mentor.facultyName}</span><Badge tone="positive">Connected</Badge></div>)}</div> : <p className="sw-subtle">Connect with a faculty mentor to receive skill reviews and approvals.</p>}
          {data.mentors.some(mentor => mentor.status === 'Pending') && <p className="sw-subtle">Mentorship request awaiting a response.</p>}
          {profile.profileChange?.status === 'Pending' && <p className="sw-subtle">Profile change awaiting faculty approval.</p>}
        </section>
      </div>
    </>;
  }

  function skillPage() {
    return <>
      <div className="sw-section-row"><div><h2>Recorded skills</h2><p>{skills.length} saved · {skills.filter(skill => skill.status === 'Mentor reviewed').length} mentor reviewed</p></div>
        <button className="sw-button sw-primary" onClick={() => openEditor({ kind: 'skill' })}><Plus size={18} aria-hidden="true" /> Add skill</button></div>
      {skills.length ? <div className="sw-card-grid">{skills.map(skill => <article className="sw-panel sw-skill-card" key={skill.id}>
        <div className="sw-panel-title"><div><h2>{skill.name}</h2><Badge tone={statusTone(skill.status)}>{skill.status === 'Self-reported' ? 'Awaiting faculty review' : skill.status}</Badge></div>
          <button className="sw-button sw-secondary" onClick={() => openEditor({ kind: 'skill', skill })}><Pencil size={15} aria-hidden="true"/> Edit<span className="sr-only"> {skill.name}</span></button></div>
        <div className="sw-skill-score"><strong>{skill.level}%</strong><span>Self-assessed</span></div><Meter value={skill.level} label={skill.name + ' proficiency'} />
        <details className="sw-evidence"><summary>Evidence or experience</summary><p>{skill.evidence}</p>{skill.reviewer && <span className="sw-reviewed"><CheckCircle2 size={16} aria-hidden="true" /> Reviewed by {skill.reviewer}</span>}</details>
      </article>)}</div> : <Empty>Add your first skill to build your profile.</Empty>}
      <section className="sw-panel"><PanelTitle title="Practice assessments" description="Try a short quiz to record a practice score."/>
        <div className="sw-quiz-grid">{data.quizzes.map(quiz => <button className="sw-quiz-card" key={quiz.skill} onClick={() => openEditor({ kind: 'quiz', quiz })}>
          <span className="sw-list-icon"><ClipboardList size={21} aria-hidden="true" /></span><span><strong>{quiz.skill}</strong><small>{quiz.questions.length} questions</small></span><ArrowRight size={17} aria-hidden="true" /></button>)}</div>
        <h3 className="sw-subheading">Assessment history</h3>
        {(profile.assessments || []).length ? <div className="sw-list">{[...(profile.assessments || [])].reverse().map(assessment => <div className="sw-list-row" key={assessment.id}>
          <span className="sw-list-icon"><CheckCircle2 size={19} aria-hidden="true" /></span><div className="sw-list-copy"><strong>{assessment.skill}</strong><p>{formatDate(assessment.date)}</p></div><Badge tone="neutral">{assessment.score}%</Badge></div>)}</div>
          : <Empty>No completed assessments yet.</Empty>}
      </section>
    </>;
  }

  function gapPage() {
    return target ? <section className="sw-panel">
      <PanelTitle title={target.title} description="Each required skill has a self-assessed learning target of 70%."
        action={<button className="sw-button sw-secondary" onClick={editProfile}><Pencil size={16} aria-hidden="true" /> Change target</button>} />
      <div className="sw-gap-summary"><span><strong>{metCount}</strong> targets met</span><span><strong>{missing.length}</strong> need practice</span></div>
      <div className="sw-gap-list">{target.skills.map(name => <div className="sw-gap-row" key={name}><div><strong>{name}</strong><p>{skills.some(skill => normalize(skill.name) === normalize(name)) ? scoreFor(name) + '% recorded' : 'No skill recorded'}</p></div>
        <Meter value={scoreFor(name)} label={name + ' proficiency'} /><Badge tone={scoreFor(name) >= 70 ? 'positive' : 'warning'}>{scoreFor(name) >= 70 ? 'Target met' : 'Needs practice'}</Badge></div>)}</div>
      <button className="sw-button sw-primary sw-fit" onClick={() => go('learning')}>Explore learning modules <ArrowRight size={17} aria-hidden="true" /></button>
    </section> : <section className="sw-panel"><PanelTitle title="Choose a career target" description="Set a career direction to compare your current skills with its requirements."/>
      <button className="sw-button sw-primary" onClick={editProfile}>Edit career profile</button></section>;
  }

  function learningPage() {
    const recommended = [...data.modules].sort((a, b) => Number(missing.includes(b.skill)) - Number(missing.includes(a.skill)));
    return <><section className="sw-panel sw-learning-summary"><div><h2>Your learning progress</h2><p>{completed.length} of {data.modules.length} modules completed (self-reported).</p></div>
      <Meter value={data.modules.length ? completed.length / data.modules.length * 100 : 0} label="Learning progress" /></section>
      <div className="sw-card-grid">{recommended.map(module => {
        const done = completed.includes(module.id);
        return <article className="sw-panel sw-module" key={module.id}>
          <div className="sw-panel-title"><span className="sw-list-icon"><BookOpen size={22} aria-hidden="true" /></span>
            {done ? <Badge tone="positive">Completed</Badge> : missing.includes(module.skill) && <Badge tone="warning">Recommended</Badge>}</div>
          <h2>{module.title}</h2><p>{module.description}</p><SafeLink href={module.url}>Open learning resource</SafeLink>
          <button className={'sw-button ' + (done ? 'sw-secondary' : 'sw-primary')} disabled={busy || done} onClick={() => onAction('/learning/' + module.id, {}, 'POST', 'Learning module recorded as completed.')}>
            {done ? <><Check size={17} aria-hidden="true" /> Completed (self-reported)</> : 'Mark as completed'}</button>
        </article>;
      })}</div></>;
  }

  function opportunitiesPage() {
    const visible = data.jobs.filter(job => job.active && (category === 'All' || job.type === category) &&
      normalize([job.title, job.company, ...(job.skills || [])].join(' ')).includes(normalize(search)));
    return <><div className="sw-filters"><label className="sw-field sw-search"><span>Search opportunities</span><span className="sw-search-input"><Search size={19} aria-hidden="true" />
      <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Title, company or skill" /></span></label>
      <label className="sw-field"><span>Opportunity type</span><select value={category} onChange={event => setCategory(event.target.value)}>{['All', 'Internship', 'Job', 'Project', 'Training'].map(item => <option key={item}>{item}</option>)}</select></label></div>
      <p className="sw-result-count">{visible.length} {visible.length === 1 ? 'opportunity' : 'opportunities'}</p>
      {visible.length ? <div className="sw-card-grid">{visible.map(job => {
        const required = job.skills || [];
        const matched = required.filter(name => scoreFor(name) >= 70).length;
        return <article className="sw-panel sw-opportunity" key={job.id}>
          <div className="sw-panel-title"><Badge tone="positive">{job.type} · Open</Badge>{applied.has(job.id) && <Badge tone="neutral">Applied</Badge>}</div>
          <h2>{job.title}</h2><p className="sw-subtle">{job.company}{job.location ? ' · ' + job.location : ''}</p>
          <p className="sw-description">{job.description}</p>{job.compensation && <p className="sw-compensation">{job.compensation}</p>}
          {required.length > 0 && <div className="sw-match"><strong>{Math.round(matched / required.length * 100)}% skill match</strong><p>Based on your self-assessed skills at 70% or higher.</p><Meter value={matched / required.length * 100} label="Self-assessed skill match" /><div className="sw-tags">{required.map((name, i) => <Badge key={name + i}>{name}</Badge>)}</div></div>}
          <button className={'sw-button ' + (applied.has(job.id) ? 'sw-secondary' : 'sw-primary')} disabled={busy || applied.has(job.id)} onClick={() => onAction('/jobs/' + job.id + '/apply', {}, 'POST', 'Application submitted.')}>
            {applied.has(job.id) ? <><Check size={17} aria-hidden="true" /> Applied</> : <>Apply <ArrowRight size={17} aria-hidden="true" /></>}</button>
        </article>;
      })}</div> : <Empty>No opportunities match your search.</Empty>}</>;
  }

  function applicationsPage() {
    return data.applications.length ? <div className="sw-application-list">{data.applications.map(application =>
      <article className="sw-panel sw-application" key={application.id}>
        <div className="sw-panel-title"><div><h2>{application.title}</h2><p>{application.company} · Applied {formatDate(application.created)}</p></div>
          <Badge tone={statusTone(application.status)}>{application.status}</Badge></div>
        <div className="sw-application-noc"><div><strong>Academic NOC</strong><Badge tone={statusTone(application.noc)}>{application.noc}</Badge></div>
          {application.noc === 'Not requested' && application.status !== 'Rejected' &&
            (acceptedFaculty.length ? <div className="sw-action-wrap">{acceptedFaculty.map(mentor => <button className="sw-button sw-secondary" key={mentor.id} disabled={busy} onClick={() => onAction('/applications/' + application.id + '/noc', { mentorId: mentor.id }, 'POST', 'NOC request submitted.')}>Request NOC from {mentor.facultyName}</button>)}</div>
              : <button className="sw-text-button" onClick={() => go('mentorship')}>Connect with a faculty mentor</button>)}</div>
      </article>)}</div> : <Empty><p>Your submitted applications will appear here.</p><button className="sw-button sw-primary" onClick={() => go('opportunities')}>Explore opportunities</button></Empty>;
  }

  function portfolioPage() {
    return <>{(['projects', 'certifications'] as const).map(collection => <section className="sw-panel" key={collection}>
      <PanelTitle title={collection === 'projects' ? 'Projects' : 'Certifications'}
        description={collection === 'projects' ? 'Show what you have built and learned.' : 'Record your relevant credentials.'}
        action={<button className="sw-button sw-secondary" onClick={() => openEditor({ kind: 'entry', collection })}><Plus size={17} aria-hidden="true" /> Add {collection === 'projects' ? 'project' : 'certification'}</button>} />
      {profile[collection]?.length ? <div className="sw-portfolio-list">{profile[collection]!.map(entry => <article key={entry.id} className="sw-portfolio-entry">
        <span className="sw-list-icon">{collection === 'projects' ? <BriefcaseBusiness size={21} aria-hidden="true" /> : <FileBadge size={21} aria-hidden="true" />}</span>
        <div><h3>{entry.title}</h3><Badge tone={statusTone(entry.status || 'Recorded')}>{entry.status || 'Recorded evidence'}</Badge><p>{entry.description}</p>{entry.reviewer && <p className="sw-subtle">Reviewed by {entry.reviewer}</p>}{entry.url && <SafeLink href={entry.url}>View evidence</SafeLink>}</div></article>)}</div> : <Empty>No {collection} recorded yet.</Empty>}
    </section>)}</>;
  }

  const renderContent = () => {
    switch (activeView) {
      case 'overview': return overview();
      case 'skills': return skillPage();
      case 'gap': return gapPage();
      case 'learning': return learningPage();
      case 'opportunities': return opportunitiesPage();
      case 'applications': return applicationsPage();
      case 'portfolio': return portfolioPage();
      case 'mentorship': return <>{mentorPanel}{advisorPanel}</>;
      case 'profile': return <>{career}
        {profile.profileChange && <section className="sw-panel"><PanelTitle title="Profile change request" action={<Badge tone={statusTone(profile.profileChange.status)}>{profile.profileChange.status}</Badge>}/><p className="sw-subtle">{profile.profileChange.status === 'Pending' ? 'Assigned to ' + profile.profileChange.facultyName + '. Your existing profile remains in use until approval.' : 'Last request: ' + profile.profileChange.status + '.'}</p>{profile.profileChange.status === 'Pending' && <dl className="sw-profile-details"><div><dt>Proposed institution</dt><dd>{profile.profileChange.college || 'Not supplied'}</dd></div><div><dt>Proposed career target</dt><dd>{profile.profileChange.target || 'Not selected'}</dd></div><div className="sw-profile-about"><dt>Proposed introduction</dt><dd>{profile.profileChange.bio || 'Not supplied'}</dd></div></dl>}{profile.profileChange.status === 'Pending' && <button className="sw-button sw-secondary sw-fit" disabled={busy} onClick={() => onAction('/profile-change', {}, 'DELETE', 'Profile change cancelled.')}>Cancel request</button>}</section>}
        <section className="sw-panel"><PanelTitle title="Portfolio and skills" description="Manage evidence separately. Updated skills require a fresh faculty review."/><div className="sw-action-wrap"><button className="sw-button sw-secondary" onClick={() => go('skills')}>Manage skills</button><button className="sw-button sw-secondary" onClick={() => go('portfolio')}>Manage portfolio</button></div></section></>;
    }
  };

  const renderEditor = () => {
    if (!editor) return null;
    if (editor.kind === 'quiz') return <PracticeQuiz quiz={editor.quiz} onClose={closeEditor} onRefresh={onRefresh} onSessionExpired={onSessionExpired} />;
    if (editor.kind === 'profile') {
      const snapshot = editor.profile;
      return <Dialog title="Edit career profile" description={initialProfile ? "Complete your first career profile." : "Your existing profile stays in use until an accepted faculty mentor approves the requested changes."} busy={busy} onClose={closeEditor}>
        <EditForm busy={busy} onSave={values => saveAndClose('/profile', { ...values, expectedRevision: snapshot.profileRevision ?? 0 }, 'PUT', initialProfile ? 'Career profile created.' : 'Profile change submitted for faculty approval.')} onCancel={closeEditor} saveLabel={initialProfile ? 'Create profile' : 'Request approval'}>
          <TextField label="Institution" name="college" value={snapshot.college} maxLength={300} placeholder="Your college or institution" />
          <label className="sw-field"><span>Career target</span><select name="target" defaultValue={snapshot.target || ''}><option value="">Choose a career target</option>{data.paths.map(path => <option key={path.title}>{path.title}</option>)}</select></label>
          <TextArea label="About you" name="bio" value={snapshot.bio} maxLength={2000} placeholder="Tell us about your interests and goals." />
          {!initialProfile && <label className="sw-field"><span>Faculty reviewer</span><select name="mentorId" required defaultValue=""><option value="">Select an accepted faculty mentor</option>{acceptedFaculty.map(mentor => <option key={mentor.id} value={mentor.id}>{mentor.facultyName}</option>)}</select></label>}
          {!initialProfile && !acceptedFaculty.length && <p className="sw-info">Connect with a faculty mentor under Faculty & reviews before submitting a profile change.</p>}
        </EditForm>{error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
      </Dialog>;
    }
    if (editor.kind === 'skill') {
      const skill = editor.skill;
      return <Dialog title={skill ? 'Edit skill' : 'Add skill'} description={skill ? 'Update your self-assessed proficiency and evidence.' : 'Record a skill and the work that supports it.'} busy={busy} onClose={closeEditor}>
        <EditForm busy={busy} onCancel={closeEditor} saveLabel={skill ? 'Save changes' : 'Add skill'} onSave={values => saveAndClose(
          skill ? '/skills/' + skill.id : '/skills', { name: values.name, evidence: values.evidence, level: Number(values.level), ...(skill ? { expectedRevision: skill.revision ?? 0 } : {}) },
          skill ? 'PUT' : 'POST', skill ? 'Skill updated.' : 'Skill added.')}>
          <TextField label="Skill" name="name" value={skill?.name} required maxLength={100} placeholder="e.g. SQL" />
          <TextField label="Self-assessed proficiency (0–100)" name="level" value={skill?.level ?? ''} type="number" required min={0} max={100} />
          <TextArea label="Evidence or experience" name="evidence" value={skill?.evidence} required maxLength={1000} />
          {skill?.status === 'Mentor reviewed' && <p className="sw-info">Changing this skill will return it to self-reported status so your mentor can review the updated evidence.</p>}
        </EditForm>{error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
      </Dialog>;
    }
    if (editor.kind === 'entry') {
      const item = editor.collection === 'projects' ? 'project' : 'certification';
      return <Dialog title={'Add ' + item} description="New portfolio evidence is awaiting faculty review until an accepted mentor approves it." busy={busy} onClose={closeEditor}><EditForm busy={busy} onCancel={closeEditor} saveLabel={'Add ' + item}
        onSave={values => saveAndClose('/portfolio/' + editor.collection, values, 'POST', 'Portfolio updated.')}>
        <TextField label="Title" name="title" required maxLength={150} /><TextArea label={item === 'project' ? 'Description' : 'Issuer and description'} name="description" required maxLength={1500} /><TextField label="Evidence URL (optional)" name="url" type="url" maxLength={500} placeholder="https://…" />
      </EditForm>{error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}</Dialog>;
    }
    if (editor.kind === 'mentor') return <Dialog title="Request mentorship" description="An accepted mentor or academic account can view the skills and portfolio you recorded." busy={busy} onClose={closeEditor}>
      <EditForm busy={busy} onCancel={closeEditor} saveLabel="Send request" onSave={values => saveAndClose('/mentorships', values, 'POST', 'Mentorship request sent.')}><TextField label="Faculty or academic account email" name="email" type="email" required maxLength={254} /></EditForm>
      {error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
    </Dialog>;
    return <Dialog title="Remove mentorship?" busy={busy} onClose={closeEditor}><p className="sw-description">Removing {editor.name} ends their access to your profile. Existing completed reviews remain part of your record.</p>
      <div className="sw-form-actions"><button className="sw-button sw-secondary" disabled={busy} onClick={closeEditor}>Cancel</button>
        <button className="sw-button sw-danger" disabled={busy} onClick={() => saveAndClose('/mentorships/' + editor.id, {}, 'DELETE', 'Mentorship removed.')}>Remove mentorship</button></div>
      {error && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
    </Dialog>;
  };

  return <div className="student-workspace">
    <header className="sw-header"><div className="sw-header-brand"><button className="sw-icon-button sw-menu-button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={23} /></button><Brand onHome={() => go('overview')} /></div>
      <div className="sw-account"><button className="sw-account-trigger" onClick={() => go('profile')} aria-label="Open profile settings"><span className="sw-avatar" aria-hidden="true"><UserRound size={20} /></span><span className="sw-account-name"><strong>{user.name}</strong><span>Profile settings</span></span></button>
        <button className="sw-button sw-secondary sw-signout" aria-label="Sign out" onClick={onLogout}><LogOut size={17} aria-hidden="true" /><span>Sign out</span></button></div></header>
    <div className="sw-layout"><aside className="sw-sidebar"><div className="sw-sidebar-title">Student workspace</div>{navigation}<div className="sw-sidebar-foot"><GraduationCap size={19} aria-hidden="true" /><span>Skills, learning and career opportunities</span></div></aside>
      <main className="sw-main"><div className="sw-content"><header className="sw-page-title"><h1>{activeView === 'overview' ? 'Welcome, ' + (user.name.trim().split(/\s+/)[0] || 'student') : current.label}</h1>{activeView !== 'overview' && <p>{current.description}</p>}</header>
        {error && !editor && <p className="sw-alert sw-alert-error" role="alert">{error}</p>}
        {notice && <p className="sw-alert sw-alert-success" role="status"><CheckCircle2 size={18} aria-hidden="true" />{notice}</p>}
        {renderContent()}
      </div></main></div>
    {mobileOpen && <Dialog title="Student workspace" drawer onClose={() => setMobileOpen(false)}>{navigation}</Dialog>}
    {renderEditor()}
  </div>;
}

