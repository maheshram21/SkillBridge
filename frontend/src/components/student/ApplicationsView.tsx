import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ApplicationsViewProps {
  onNavigate: (view: string) => void;
}

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({
  onNavigate,
}) => {
  const applications = [
    {
      id: 'app-1',
      role: 'Backend Developer Intern — Core Systems',
      company: 'TMR Group',
      appliedDate: '05 Sep 2026',
      status: 'Shortlisted for Interview',
      statusColor: 'emerald',
      matchScore: 91,
      currentRound: 'Technical Architecture Round (Scheduled: 18 Sep 2026)',
      nocStatus: 'NOC Approved by Head of Dept.',
      notes:
        'Recruiter commended verified SQL index optimization score and repository code cleanliness.',
    },
    {
      id: 'app-2',
      role: 'Cloud Systems & SRE Associate',
      company: 'Tata Consultancy Services',
      appliedDate: '02 Sep 2026',
      status: 'Under Review',
      statusColor: 'blue',
      matchScore: 84,
      currentRound: 'Institutional T&P Verification Completed',
      nocStatus: 'NOC Pre-Cleared',
      notes:
        'Application forwarded to corporate campus recruitment team.',
    },
    {
      id: 'app-3',
      role: 'Graduate Systems Engineer — Specialist',
      company: 'Infosys Limited',
      appliedDate: '28 Aug 2026',
      status: 'Online Assessment Scheduled',
      statusColor: 'amber',
      matchScore: 88,
      currentRound: 'Proctored Aptitude & DSA Test (22 Sep 2026)',
      nocStatus: 'Campus Drive Eligibility Verified',
      notes:
        'Eligible for Day-1 Campus placement drive based on 8.42 CGPA.',
    },
    {
      id: 'app-4',
      role: 'FinTech Distributed Ledger Capstone',
      company: 'NPCI Lab',
      appliedDate: '20 Aug 2026',
      status: 'Accepted',
      statusColor: 'emerald',
      matchScore: 79,
      currentRound: 'Team Allocated (Faculty Advisor Assigned)',
      nocStatus: 'Academic Credit Endorsed',
      notes:
        'Commencing Sprint 1 architecture design review.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">

        <div>
          <div className="flex items-center gap-2 mb-2">

            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              APPLICATION TRACKING
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-[10px] font-mono uppercase font-semibold text-emerald-600">
              T&P CELL VERIFIED PIPELINE
            </span>

          </div>

          <h1 className="text-3xl font-extrabold text-slate-900">
            My Applied Opportunities & Drives
          </h1>

          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Track internship, placement and research applications submitted through SkillBridge AI.
          </p>
        </div>

        <button
          onClick={() => onNavigate('opportunities')}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 font-mono"
        >
          Browse Open Opportunities →
        </button>

      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 uppercase font-mono">
            Applications
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">4</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 uppercase font-mono">
            Shortlisted
          </p>
          <h2 className="text-3xl font-bold text-emerald-600 mt-1">1</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 uppercase font-mono">
            Under Review
          </p>
          <h2 className="text-3xl font-bold text-blue-600 mt-1">2</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 uppercase font-mono">
            Accepted
          </p>
          <h2 className="text-3xl font-bold text-emerald-600 mt-1">1</h2>
        </div>

      </div>

      {/* ================= APPLICATION LIST ================= */}
      <div className="space-y-5">

        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >

            {/* Top Row */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-emerald-600 font-bold">
                    {app.company}
                  </span>

                  <span className="text-slate-300">•</span>

                  <span className="text-slate-500">
                    Applied {app.appliedDate}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  {app.role}
                </h3>

                <p className="text-sm text-slate-600 mt-2">
                  Current Stage:
                  <span className="font-semibold text-slate-900 ml-1">
                    {app.currentRound}
                  </span>
                </p>
              </div>

              {/* Status */}
              <div className="text-left lg:text-right">

                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                    app.statusColor === 'emerald'
                      ? 'bg-emerald-100 text-emerald-700'
                      : app.statusColor === 'blue'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {app.status}
                </span>

                <p className="mt-2 text-sm font-semibold text-slate-700">
                  Profile Match: {app.matchScore}%
                </p>

              </div>

            </div>

            {/* Progress */}
            <div className="mt-5">
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Application Strength</span>
                <span>{app.matchScore}%</span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div
                  className="bg-emerald-500 h-2.5 rounded-full"
                  style={{ width: `${app.matchScore}%` }}
                />
              </div>
            </div>

            {/* Notes */}
            <div className="mt-5 bg-slate-50 border border-slate-200 rounded-lg p-4">

              <p className="text-xs font-mono uppercase text-slate-500 mb-2">
                Recruiter Feedback
              </p>

              <p className="text-sm text-slate-700 italic">
                "{app.notes}"
              </p>

            </div>

            {/* NOC */}
            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-700 font-medium">
              <CheckCircle2 className="w-5 h-5" />
              {app.nocStatus}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};
