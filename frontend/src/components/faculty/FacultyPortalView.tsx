import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface FacultyPortalViewProps {
  onNavigate?: (view: string) => void;
}

export const FacultyPortalView: React.FC<FacultyPortalViewProps> = () => {
  const [activeTab, setActiveTab] = useState<'mentees' | 'verifications' | 'noc'>(
    'mentees'
  );

  const [verifiedSkillIds, setVerifiedSkillIds] = useState<string[]>([]);
  const [approvedNocIds, setApprovedNocIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const mentees = [
    {
      id: 'mentee-1',
      name: 'Mahesh Ram',
      rollNo: '25NG1A05E5',
      cgpa: '7.89',
      targetRole: 'Software Engineer (Backend)',
      readiness: 76,
      topGap: 'Spring Boot (+23 Gap)',
      status: 'On Track',
      recentActivity:
        'Submitted Inventory Management REST API repo for faculty audit',
    },
    {
      id: 'mentee-2',
      name: 'Ananya Sharma',
      rollNo: '25NG1A03F1',
      cgpa: '8.78',
      targetRole: 'Full Stack Engineer',
      readiness: 84,
      topGap: 'Docker Containerization',
      status: 'Ready for Drives',
      recentActivity:
        'Cleared TCS Research & Innovation interview shortlist',
    },
    {
      id: 'mentee-3',
      name: 'Rohan Deshmukh',
      rollNo: '25NG1A04B2',
      cgpa: '7.90',
      targetRole: 'Cloud Systems Associate',
      readiness: 62,
      topGap: 'Linux & Networking',
      status: 'Needs Support',
      recentActivity:
        'Referred to Cloud Computing Lab remedial sessions',
    },
  ];

  const pendingVerifications = [
    {
      id: 'ver-1',
      studentName: 'Mahesh Ram',
      skillName: 'REST APIs & JWT Security',
      artifact: 'GitHub Repo: inventory-core',
      commitHash: 'commit #76505Fb (46 commits audited)',
      dateSubmitted: '04 Sep 2026',
      claimText:
        'Demonstrated authenticated CRUD with JWT and Swagger OpenAPI documentation.',
    },
    {
      id: 'ver-2',
      studentName: 'Siddharth V.',
      skillName: 'Distributed Database Indexing',
      artifact: 'Laboratory Practical Logbook (DBMS Lab)',
      commitHash: 'Lab Exercise 8 (B-Tree Optimization)',
      dateSubmitted: '02 Sep 2026',
      claimText:
        'Implemented covering index and compared EXPLAIN query execution plans.',
    },
  ];

  const pendingNocs = [
    {
      id: 'noc-1',
      studentName: 'Mahesh Ram',
      company: 'TMR Group',
      duration: '6 Months (Jan – Jun 2027)',
      stipend: '₹45,000 / month',
      role: 'Backend Developer Intern',
      attendanceVerified: '88% Attendance (Eligible)',
    },
    {
      id: 'noc-2',
      studentName: 'Ananya Sharma',
      company: 'Tata Consultancy Services',
      duration: '3 Months Summer',
      stipend: '₹35,000 / month',
      role: 'Cloud Systems Associate',
      attendanceVerified: '92% Attendance (Eligible)',
    },
  ];

  const handleVerify = (
    id: string,
    skill: string,
    student: string
  ) => {
    setVerifiedSkillIds((prev) => [...prev, id]);

    setToastMessage(
      `Faculty endorsement recorded for ${student} on ${skill}. Digital portfolio updated.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleApproveNoc = (
    id: string,
    student: string,
    company: string
  ) => {
    setApprovedNocIds((prev) => [...prev, id]);

    setToastMessage(
      `Institutional NOC issued for ${student} at ${company}. Sent to Registrar.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 text-slate-800 px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />

          <span className="text-xs font-medium">
            {toastMessage}
          </span>
        </div>
      )}

      {/* Header Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>

          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              FACULTY MENTORSHIP
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              DR. PULI DANAIAH • CSE DEPT • PROFESSOR & MENTOR
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Faculty Mentoring & Skill Verification Console
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Audit student project deliverables, issue empirical skill
            endorsements, and approve internship No-Objection Certificates
            (NOCs).
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 text-xs font-mono">

          <button
            onClick={() => setActiveTab('mentees')}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === 'mentees'
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Mentees (48)
          </button>

          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === 'verifications'
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Verifications ({pendingVerifications.length - verifiedSkillIds.length})
          </button>

          <button
            onClick={() => setActiveTab('noc')}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === 'noc'
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            NOCs ({pendingNocs.length - approvedNocIds.length})
          </button>

        </div>
      </div>

      {/* =======================================================
          MENTEES TAB
         ======================================================= */}
      {activeTab === 'mentees' && (
        <div className="space-y-4">

          <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
            ASSIGNED STUDENT ADVISEES
          </span>

          <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">

            {mentees.map((m) => (
              <div
                key={m.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >

                <div className="space-y-1">

                  {/* Name + Roll Number + CGPA */}
                  <div className="flex items-center gap-2 flex-wrap">

                    <h3 className="text-base font-bold text-slate-900">
                      {m.name}
                    </h3>

                    <span className="text-xs font-mono text-slate-500">
                      [{m.rollNo}]
                    </span>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      CGPA {m.cgpa}
                    </span>

                  </div>

                  {/* Target + Gap */}
                  <p className="text-xs text-slate-600">

                    Target:{' '}

                    <strong className="text-slate-800">
                      {m.targetRole}
                    </strong>

                    {' • '}

                    Top Gap:{' '}

                    <strong className="text-amber-600">
                      {m.topGap}
                    </strong>

                  </p>

                  {/* Recent Activity */}
                  <p className="text-[11px] text-slate-500 italic">
                    Recent: {m.recentActivity}
                  </p>

                </div>

                {/* Readiness + Audit */}
                <div className="flex items-center gap-4 shrink-0">

                  <div className="text-left md:text-right font-mono">

                    <span className="text-xs text-slate-500 block">
                      READINESS
                    </span>

                    <span className="text-lg font-bold text-emerald-600">
                      {m.readiness}%
                    </span>

                  </div>

                  <button
                    onClick={() => setActiveTab('verifications')}
                    className="bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200 hover:border-emerald-600 font-semibold text-xs px-3.5 py-1.5 rounded transition-colors"
                  >
                    Audit Deliverables
                  </button>

                </div>

              </div>
            ))}

          </div>
        </div>
      )}

      {/* =======================================================
          VERIFICATIONS TAB
         ======================================================= */}
      {activeTab === 'verifications' && (
        <div className="space-y-4">

          <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
            PENDING STUDENT DELIVERABLE AUDITS
          </span>

          <div className="space-y-4">

            {pendingVerifications.map((item) => {
              const isVerified = verifiedSkillIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="p-6 rounded-lg bg-white border border-slate-200 space-y-4"
                >

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">

                    <div>

                      <span className="text-xs font-mono text-emerald-600 font-bold block">
                        STUDENT: {item.studentName}
                      </span>

                      <h3 className="text-base font-bold text-slate-900 mt-0.5">
                        {item.skillName}
                      </h3>

                      <span className="text-xs text-slate-500 font-mono">
                        {item.artifact} • {item.commitHash}
                      </span>

                    </div>

                    <span className="text-xs font-mono text-slate-500">
                      Submitted: {item.dateSubmitted}
                    </span>

                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded border border-slate-200 leading-relaxed">
                    "{item.claimText}"
                  </p>

                  <div className="flex items-center justify-end gap-3 pt-2">

                    {isVerified ? (

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                        Verified & Digitally Endorsed
                      </span>

                    ) : (

                      <button
                        onClick={() =>
                          handleVerify(
                            item.id,
                            item.skillName,
                            item.studentName
                          )
                        }
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded transition-colors shadow-sm"
                      >
                        Endorse & Verify Competence
                      </button>

                    )}

                  </div>

                </div>
              );
            })}

          </div>
        </div>
      )}

      {/* =======================================================
          NOC TAB
         ======================================================= */}
      {activeTab === 'noc' && (
        <div className="space-y-4">

          <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
            INTERNSHIP NO-OBJECTION CERTIFICATE (NOC) APPROVALS
          </span>

          <div className="space-y-4">

            {pendingNocs.map((item) => {
              const isApproved = approvedNocIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >

                  <div className="space-y-1">

                    <h3 className="text-base font-bold text-slate-900">
                      {item.studentName}
                    </h3>

                    <p className="text-xs text-emerald-600 font-medium">
                      {item.role} at {item.company}
                    </p>

                    <p className="text-xs text-slate-600 font-mono">
                      Duration: {item.duration} • Stipend: {item.stipend}
                    </p>

                    <span className="text-[11px] text-emerald-600 font-mono block">
                      ✓ {item.attendanceVerified}
                    </span>

                  </div>

                  <div>

                    {isApproved ? (

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                        NOC Issued (Institutional Seal Applied)
                      </span>

                    ) : (

                      <button
                        onClick={() =>
                          handleApproveNoc(
                            item.id,
                            item.studentName,
                            item.company
                          )
                        }
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded transition-colors shadow-sm"
                      >
                        Approve Institutional NOC
                      </button>

                    )}

                  </div>

                </div>
              );
            })}

          </div>
        </div>
      )}

    </div>
  );
};
