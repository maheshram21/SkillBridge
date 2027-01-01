export type User = { id: string; name: string; email: string; role: 'student' | 'faculty' | 'industry' | 'academia' | 'admin' };
export type Skill = { id: string; name: string; evidence: string; level: number; status: string; reviewer?: string; revision?: number };
export type Entry = { id: string; title: string; description: string; url?: string; status?: 'Pending review' | 'Mentor reviewed' | 'Declined'; reviewer?: string };
export type ProfileChange = { id: string; college: string; bio: string; target: string; facultyName: string; status: 'Pending' | 'Approved' | 'Declined' | 'Cancelled'; };
export type Profile = { profileChange?: ProfileChange; profileRevision?: number; college?: string; bio?: string; target?: string; skills?: Skill[]; projects?: Entry[]; certifications?: Entry[]; completed?: string[]; assessments?: { id: string; skill: string; score: number; date: string }[] };
export type Opportunity = { id: string; title: string; company: string; description: string; type: string; skills: string[]; location: string; compensation: string; active: boolean };
export type Application = { id: string; jobId: string; title: string; company: string; studentName: string; studentEmail: string; status: string; created: string; noc: string };
export type Mentor = { id: string; facultyName: string; facultyRole?: string; studentName: string; status: string; profile?: Profile };
export type Dashboard = { adminStats?: { accounts: number; opportunities: number; applications: number; mentorships: number } | null; profile: Profile | null; jobs: Opportunity[]; applications: Application[]; mentors: Mentor[]; mentees: Mentor[]; nocRequests: Application[]; modules: { id: string; title: string; description: string; skill: string; url: string }[]; paths: { title: string; skills: string[] }[]; quizzes: { skill: string; questions: { text: string; options: string[] }[] }[]; posts: (Entry & { author: string; role: string })[] };

