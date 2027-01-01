import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Menu, LogOut, UserCircle, ArrowRight } from 'lucide-react';
import HomePage from './components/home/HomePage';
import { AuthPage, type AuthMode } from './components/auth/AuthPage';
import { Sidebar } from './components/layout/Sidebar';

import { StudentPortal } from './components/student/StudentPortal';
import type { User, Dashboard, Opportunity } from './types/workspace';
import { api, ApiError } from './lib/workspaceApi';
const card = 'rounded-xl border border-slate-200 bg-white p-5 shadow-sm';
const field = 'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm';
const button = 'rounded-lg bg-emerald-700 hover:bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60';
const secondary = 'rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800';
function Empty({ children }: React.PropsWithChildren) { return <div className={card + ' border-dashed text-sm text-slate-600'}>{children}</div>; }
function Field({ label, name, type = 'text', required = false, value, placeholder }: { label: string; name: string; type?: string; required?: boolean; value?: string | number; placeholder?: string }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<input className={field + ' mt-1'} name={name} type={type} required={required} defaultValue={value} placeholder={placeholder} min={type === 'number' ? 0 : undefined} max={type === 'number' ? 100 : undefined}/></label>;
}
function Area({ label, name, value, required = false }: { label: string; name: string; value?: string; required?: boolean }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<textarea className={field + ' mt-1'} name={name} defaultValue={value} rows={3} required={required}/></label>;
}
function Form({ children, label, busy, onSubmit }: React.PropsWithChildren<{ label: string; busy: boolean; onSubmit: (values: Record<string, string>) => Promise<boolean> }>) {
  return <form className={card + ' space-y-4'} onSubmit={async e => { e.preventDefault(); const form = e.currentTarget; const values = Object.fromEntries(new FormData(form)) as Record<string,string>; if (await onSubmit(values)) form.reset(); }}>{children}<button className={button} disabled={busy}>{busy ? 'Saving…' : label}</button></form>;
}
const statuses = ['Applied','Under Review','Shortlisted','Interview Scheduled','Offer Extended','Rejected'];

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [sessionError, setSessionError] = useState('');
  const [view, setView] = useState('overview');
  const [mobile, setMobile] = useState(false);
  const [data, setData] = useState<Dashboard | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const activeUserId = useRef<string | null>(null);
  const sessionSequence = useRef(0);
  const loadSequence = useRef(0);
  const mutationSequence = useRef(0);
  const pendingMutation = useRef(false);

  function enterUser(next: User) {
    if (activeUserId.current === next.id) {
      setUser(next);
      return;
    }
    activeUserId.current = next.id;
    loadSequence.current++;
    mutationSequence.current++;
    pendingMutation.current = false;
    setUser(next);
    setData(null);
    setView('overview');
    setBusy(false);
    setError('');
    setNotice('');
  }
  function leaveUser() {
    activeUserId.current = null;
    loadSequence.current++;
    mutationSequence.current++;
    pendingMutation.current = false;
    setUser(null);
    setData(null);
    setView('overview');
    setAuthMode(null);
    window.scrollTo(0, 0);
    setBusy(false);
    setNotice('');
    setError('');
  }
  async function load() {
    const owner = activeUserId.current;
    const request = ++loadSequence.current;
    try {
      const result = await api<Dashboard>('/api/data/dashboard');
      if (owner && owner === activeUserId.current && request === loadSequence.current) setData(result);
    } catch (err) {
      if (owner && owner === activeUserId.current && request === loadSequence.current) throw err;
    }
  }
  async function session() {
    const request = ++sessionSequence.current;
    const isCurrent = () => request === sessionSequence.current;
    setChecking(true);
    setSessionError('');
    try {
      const { user: restoredUser } = await api<{ user: User }>('/api/auth/me');
      if (isCurrent()) enterUser(restoredUser);
    } catch (err) {
      if (isCurrent() && !(err instanceof ApiError && err.status === 401)) {
        setSessionError('Unable to check your session. Try again.');
      }
    } finally {
      if (isCurrent()) setChecking(false);
    }
  }
  useEffect(() => {
    void session();
    return () => { sessionSequence.current++; };
  }, []);
  useEffect(() => {
    if (user) {
      const owner = user.id;
      load().catch(err => {
        if (activeUserId.current !== owner) return;
        if (err instanceof ApiError && err.status === 401) leaveUser();
        else setError(err.message);
      });
    }
  }, [user?.id]);
  const action = async (url: string, body: unknown = {}, method = 'POST', message = 'Saved successfully.') => {
    if (pendingMutation.current) return false;
    const owner = activeUserId.current;
    const request = ++mutationSequence.current;
    const current = () => owner === activeUserId.current && request === mutationSequence.current;
    pendingMutation.current = true;
    setBusy(true); setError(''); setNotice('');
    try {
      try { await api(url.startsWith('/api/auth/') ? url : '/api/data' + url, method, body); }
      catch (err) {
        if (current()) {
          if (err instanceof ApiError && err.status === 401) leaveUser();
          else {
            if (err instanceof ApiError && err.status === 409) await load().catch(() => {});
            if (current()) setError((err as Error).message);
          }
        }
        return false;
      }
      if (!current()) return false;
      try { await load(); }
      catch (err) {
        if (current()) {
          if (err instanceof ApiError && err.status === 401) leaveUser();
          else setError('Your change was saved, but the workspace could not be refreshed. Reload to see it.');
        }
      }
      if (current()) setNotice(message);
      return true;
    } finally {
      if (current()) { pendingMutation.current = false; setBusy(false); }
    }
  };
  const navigate = (next: string) => { setView(next); setError(''); setNotice(''); };
  const logout = async () => {
    const owner = activeUserId.current;
    try { await api('/api/auth/logout','POST',{}); if (activeUserId.current === owner) leaveUser(); }
    catch (err) { if (activeUserId.current === owner) setError((err as Error).message); }
  };
  if (checking || sessionError) return <main className="min-h-screen grid place-items-center"><div className={card}>{checking ? 'Checking your session…' : <><p>{sessionError}</p><button className={button} onClick={session}>Retry</button></>}</div></main>;
  if (!user) {
    return authMode
      ? <AuthPage mode={authMode} onModeChange={setAuthMode} onHome={() => { setAuthMode(null); window.scrollTo(0, 0); }} onLogin={enterUser} />
      : <HomePage onGetStarted={() => { setAuthMode('register'); window.scrollTo(0, 0); }} onSignIn={() => { setAuthMode('signin'); window.scrollTo(0, 0); }} />;
  }
  const header = <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3">
    <div className="flex items-center gap-3"><button aria-label="Open navigation" className="lg:hidden p-2" onClick={() => setMobile(!mobile)}><Menu size={22}/></button><div className="rounded-lg bg-slate-900 text-white p-2"><GraduationCap size={22}/></div><div><p className="font-bold">SkillBridge</p><p className="text-xs text-slate-600">Academia × Industry</p></div></div>
    <div className="flex items-center gap-3"><UserCircle size={23} className="text-slate-500 hidden sm:block"/><div className="hidden sm:block"><p className="font-semibold text-sm">{user.name}</p><p className="text-xs capitalize text-slate-600">{user.role}</p></div><button className={secondary + ' flex items-center gap-2'} onClick={logout}><LogOut size={16}/> Sign out</button></div>
  </header>;
  if (!data) return <>{header}<main className="app-canvas p-8">{error ? <div className={card}><p role="alert">{error}</p><button className={button + ' mt-4'} onClick={() => load().then(() => setError('')).catch(err => setError(err.message))}>Retry</button></div> : 'Loading your workspace…'}</main></>;
  if (user.role === 'student') {
    return <StudentPortal key={user.id} user={user} data={data} view={view} busy={busy} error={error} notice={notice}
      onNavigate={navigate} onAction={action} onRefresh={load} onLogout={logout}
      onClearFeedback={() => { setError(''); setNotice(''); }}
      onSessionExpired={() => { if (activeUserId.current === user.id) leaveUser(); }} />;
  }
  const titleMap: Record<string, string> = { overview: 'Overview', roles: 'Published opportunities', candidates: 'Applicants', applications: 'Applications', students: 'Mentees', verifications: 'Skill review', noc: 'NOC approvals', collaboration: 'Collaboration', training: 'Training', projects: 'Projects', intelligence: 'Skill intelligence', demand: 'Industry demand', programs: 'Academic programs', internships: 'Internships', placements: 'Placements', reports: 'Reports' };
  const jobCards = (list: Opportunity[]) => list.length ? <div className="grid gap-4 md:grid-cols-2">{list.map(job => <article key={job.id} className={card + ' space-y-3'}><div className="flex items-start justify-between gap-2"><div><p className="text-sm text-emerald-800 font-semibold">{job.type} · {job.active ? 'Open' : 'Closed'}</p><h2 className="text-lg font-bold">{job.title}</h2><p className="text-sm text-slate-600">{job.company}{job.location ? ' · ' + job.location : ''}</p></div></div><p className="text-sm whitespace-pre-wrap">{job.description}</p>{job.compensation && <p className="text-sm font-semibold">{job.compensation}</p>}<div className="flex flex-wrap gap-2">{(job.skills || []).map(s => <span key={s} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">{s}</span>)}</div>{user.role === 'industry' && job.active && <button disabled={busy} className={secondary} onClick={() => action('/jobs/' + job.id + '/close',{},'POST','Opportunity closed.')}>Close listing</button>}</article>)}</div> : <Empty>No opportunities available in this view.</Empty>;
  const appCards = () => data.applications.length ? <div className="space-y-4">{data.applications.map(a => <article key={a.id} className={card + ' flex flex-wrap gap-4 justify-between items-center'}><div><h2 className="font-bold">{a.title}</h2><p className="text-sm text-slate-600">{a.company} · {new Date(a.created).toLocaleDateString()}</p>{user.role === 'industry' && <p className="text-sm">{a.studentName} · {a.studentEmail}</p>}</div>{user.role === 'industry' ? <label className="text-sm font-medium">Status<select disabled={busy} className={field} value={a.status} onChange={e => action('/applications/' + a.id,{ status: e.target.value },'PATCH')}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label> : <span className="rounded-full bg-emerald-50 text-emerald-800 px-3 py-2 text-sm font-medium">{a.status}</span>}</article>)}</div> : <Empty>Applications will appear when students apply to your listings.</Empty>;
  const publish = (type = 'Internship') => <Form label="Publish opportunity" busy={busy} onSubmit={v => action('/jobs',v)}><h2 className="font-bold text-lg">Create an opportunity</h2><div className="grid gap-4 md:grid-cols-2"><Field label="Title" name="title" required/><Field label="Organization" name="company" required/><Field label="Location" name="location"/><Field label="Compensation" name="compensation"/><label className="text-sm font-medium">Category<select name="type" className={field + ' mt-1'} defaultValue={type}>{['Internship','Job','Project','Training'].map(s => <option key={s}>{s}</option>)}</select></label><Field label="Required skills (comma separated)" name="skills"/></div><Area label="Description" name="description" required/></Form>;
  const collaboration = <div className="space-y-4"><Form label="Publish notice" busy={busy} onSubmit={v => action('/collaboration',v)}><Field label="Title" name="title" required/><Area label="Collaboration description" name="description" required/></Form>{data.posts.length ? data.posts.map(post => <article className={card} key={post.id}><h2 className="font-bold">{post.title}</h2><p className="text-sm text-slate-600">{post.author} · {post.role}</p><p className="mt-3 whitespace-pre-wrap">{post.description}</p></article>) : <Empty>No collaboration notices have been published.</Empty>}</div>;
  let content: React.ReactNode;
  if (user.role === 'admin') {
    const stats = data.adminStats;
    content = stats ? <><p className="text-lg text-slate-700">Welcome, {user.name}. Platform activity summary.</p><div className="grid gap-4 sm:grid-cols-2">{[['Registered accounts',stats.accounts],['Open opportunities',stats.opportunities],['Submitted applications',stats.applications],['Accepted mentorships',stats.mentorships]].map(([label,value])=><div key={String(label)} className={card}><p className="text-sm text-slate-600">{label}</p><p className="mt-2 text-3xl font-bold">{value}</p></div>)}</div><Form label="Create verified industry account" busy={busy} onSubmit={values => action('/api/auth/provision-industry', values, 'POST', 'Industry account created.')}>
      <div><h2 className="font-bold text-lg">Provision an industry account</h2><p className="text-sm text-slate-600 mt-1">Use after verifying the organization and its request.</p></div>
      <Field label="Organization / representative name" name="name" required />
      <Field label="Verified work email" name="email" type="email" required />
      <label className="block text-sm font-medium text-slate-700">Initial password<input className={field+' mt-1'} type="password" name="password" autoComplete="new-password" minLength={10} required /></label>
    </Form></> : <Empty>Platform activity is unavailable.</Empty>;
  } else if (view === 'overview') {
    const metrics = user.role === 'industry' ? [['Open opportunities',data.jobs.filter(j=>j.active).length,'roles'],['Applications',data.applications.length,'applications'],['Shortlisted',data.applications.filter(a=>a.status==='Shortlisted').length,'candidates']] : [['Accepted mentees',data.mentees.length,'students'],['Pending requests',data.mentors.filter(m=>m.status==='Pending').length,'students'],['Collaboration notices',data.posts.length,'collaboration']];
    content = <><p className="text-lg text-slate-700">Welcome, {user.name}. Here is your account activity.</p><div className="grid gap-4 sm:grid-cols-3">{metrics.map(([label,val,dest]) => <button key={String(label)} className={card + ' text-left hover:border-emerald-700'} onClick={() => navigate(String(dest))}><p className="text-sm text-slate-600">{label}</p><p className="text-3xl font-bold mt-2">{val}</p><ArrowRight size={17} className="mt-2 text-emerald-800"/></button>)}</div>{<Empty>{user.role === 'industry' ? 'Publish a listing to start receiving applications from students.' : 'Students can request mentorship using your registered email.'}</Empty>}</>;
  } else if (user.role === 'industry') {
    if (view === 'applications' || view === 'candidates') content = appCards();
    else if (view === 'collaboration') content = collaboration;
    else content = <>{publish(view === 'training' ? 'Training' : view === 'projects' ? 'Project' : 'Internship')}{jobCards(data.jobs.filter(j=>view==='training'?j.type==='Training':view==='projects'?j.type==='Project':true))}</>;
  } else if (user.role === 'academia') {
    if (view === 'collaboration' || view === 'programs') content = collaboration;
    else if (view === 'internships' || view === 'placements' || view === 'demand') content = jobCards(data.jobs.filter(j=>view==='internships'?j.type==='Internship':view==='placements'?j.type==='Job':true));
    else if (view === 'intelligence' || view === 'reports') {
      const aggregates = new Map<string,{ total:number; count:number }>();
      data.mentees.forEach(m=>(m.profile?.skills||[]).forEach(skill=>{
        const entry=aggregates.get(skill.name)||{total:0,count:0};
        entry.total+=skill.level; entry.count++; aggregates.set(skill.name,entry);
      }));
      content = <><div className={card}><p className="text-sm text-slate-600">Students who accepted profile sharing</p><p className="text-3xl font-bold">{data.mentees.length}</p></div>{aggregates.size ? [...aggregates].map(([name,entry])=><div className={card} key={name}><p className="font-bold">{name}</p><p className="text-sm">{entry.count} recorded · {Math.round(entry.total/entry.count)}% average self-assessed proficiency</p></div>) : <Empty>No shared skill data yet. Students can grant access through mentorship requests.</Empty>}</>;
    } else content = <>{data.mentors.filter(m=>m.status==='Pending').map(m=><div key={m.id} className={card+' flex flex-wrap items-center gap-3'}><p className="flex-1">{m.studentName} requests academic profile sharing.</p>{['Accepted','Declined'].map(status=><button className={secondary} key={status} disabled={busy} onClick={()=>action('/mentorships/'+m.id,{status},'PATCH')}>{status}</button>)}</div>)}{data.mentees.length ? data.mentees.map(m=><article key={m.id} className={card}><h2 className="font-bold">{m.studentName}</h2><p className="text-sm">{m.profile?.college || 'Institution not supplied'}</p><p className="text-sm">{m.profile?.skills?.length || 0} recorded skills · {m.profile?.completed?.length || 0} completed modules</p></article>) : <Empty>No students have granted profile access yet.</Empty>}</>;
  } else if (user.role === 'faculty') {
    if (view === 'collaboration') content = collaboration;
    else if (view === 'noc') content = data.nocRequests.length ? data.nocRequests.map(a=><article className={card+' space-y-3'} key={a.id}><h2 className="font-bold">{a.studentName} · {a.title}</h2><p>NOC status: {a.noc}</p>{a.noc === 'Pending' && ['Approved','Declined'].map(status=><button key={status} disabled={busy} className={secondary+' mr-2'} onClick={()=>action('/applications/'+a.id+'/noc',{status},'PATCH')}>{status}</button>)}</article>) : <Empty>No NOC requests are currently available.</Empty>;
    else content = <>{data.mentors.filter(m=>m.status === 'Pending').map(m=><div className={card + ' flex gap-3 flex-wrap items-center'} key={m.id}><p className="font-semibold flex-1">{m.studentName} requests mentorship.</p>{['Accepted','Declined'].map(s=><button className={s==='Accepted'?button:secondary} disabled={busy} key={s} onClick={()=>action('/mentorships/'+m.id,{status:s},'PATCH')}>{s==='Accepted'?'Accept':'Decline'}</button>)}</div>)}{data.mentees.length?data.mentees.map(m=><section className={card+' space-y-3'} key={m.id}><h2 className="font-bold text-lg">{m.studentName}</h2><p>{m.profile?.college || 'Institution not supplied'}</p>{m.profile?.profileChange?.status === 'Pending' && <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 space-y-2"><h3 className="font-semibold">Profile change awaiting approval</h3><p><strong>Institution:</strong> {m.profile.profileChange.college || 'Not supplied'}</p><p><strong>Career target:</strong> {m.profile.profileChange.target || 'Not selected'}</p><p className="whitespace-pre-wrap"><strong>Introduction:</strong> {m.profile.profileChange.bio || 'Not supplied'}</p><div className="flex flex-wrap gap-2">{['Approved','Declined'].map(status => <button key={status} disabled={busy} className={status === 'Approved' ? button : secondary} onClick={() => action('/mentorships/'+m.id+'/profile-change', {requestId:m.profile!.profileChange!.id,status},'PATCH')}>{status === 'Approved' ? 'Approve changes' : 'Decline changes'}</button>)}</div></div>}{m.profile?.skills?.map(s=><div className="border-t border-slate-200 pt-3 flex flex-wrap gap-3 items-center" key={s.id}><div className="flex-1"><p className="font-semibold">{s.name} · {s.status}</p><p className="text-sm">{s.evidence}</p></div>{s.status === 'Self-reported' && <button className={secondary} disabled={busy} onClick={()=>action('/mentorships/'+m.id+'/review',{skillId:s.id, expectedRevision:s.revision ?? 0})}>Mark reviewed</button>}</div>)}{!m.profile?.skills?.length&&<p className="text-slate-600">No skills recorded yet.</p>}{(['projects','certifications'] as const).flatMap(kind => (m.profile?.[kind] || []).filter(entry => entry.status === 'Pending review').map(entry => <div key={entry.id} className="border-t border-slate-200 pt-3 space-y-2"><p className="font-semibold">{entry.title} · {kind === 'projects' ? 'Project' : 'Certification'} awaiting review</p><p className="text-sm whitespace-pre-wrap">{entry.description}</p>{entry.url && /^https?:\/\//i.test(entry.url) && <a href={entry.url} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">Open evidence</a>}<div className="flex gap-2 flex-wrap"><button className={button} disabled={busy} onClick={() => action('/mentorships/'+m.id+'/portfolio-review',{kind,entryId:entry.id,status:'Mentor reviewed'},'PATCH')}>Approve evidence</button><button className={secondary} disabled={busy} onClick={() => action('/mentorships/'+m.id+'/portfolio-review',{kind,entryId:entry.id,status:'Declined'},'PATCH')}>Decline</button></div></div>))}</section>):<Empty>No accepted mentees yet.</Empty>}</>;
  }
  return <div className="min-h-screen bg-slate-50 text-slate-900">{header}<div className="flex"><Sidebar currentRole={user.role} currentView={view} onNavigate={navigate} isOpenMobile={mobile} onCloseMobile={()=>setMobile(false)}/><main className="app-canvas flex-1 min-w-0 px-4 sm:px-8 py-8"><div className="max-w-6xl mx-auto space-y-5"><div className="border-b border-slate-200 pb-4"><p className="text-sm capitalize font-semibold text-emerald-800">{user.role} portal</p><h1 className="text-3xl font-bold mt-1">{titleMap[view] || 'Overview'}</h1></div>{error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 text-red-900 p-3">{error}</p>}{notice && <p role="status" className="rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 p-3">{notice}</p>}{content}</div></main></div></div>;
}
export default App;








