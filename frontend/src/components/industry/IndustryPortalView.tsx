import React, { useState } from 'react';
import {
  CheckCircle2,
} from 'lucide-react';

interface IndustryPortalViewProps {
  onNavigate?: (view: string) => void;
}

export const IndustryPortalView: React.FC<IndustryPortalViewProps> = () => {
  const [selectedRole, setSelectedRole] = useState<string>('role-1');
  const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openRoles = [
    {
      id: 'role-1',
      title: 'Backend Developer Intern',
      organization: 'TMR Group',
      location: 'Bengaluru / Hybrid',
      qualifiedCount: 27,
      topCandidateScore: 94,
      openings: 4,
      requiredSkills: [
        { name: 'Java', minThreshold: 80 },
        { name: 'SQL', minThreshold: 70 },
        { name: 'REST APIs', minThreshold: 70 },
        { name: 'Spring Boot', minThreshold: 60 },
      ],
    },
    {
      id: 'role-2',
      title: 'Cloud Systems Engineering Associate',
      organization: 'TMR Group',
      location: 'Pune / Remote',
      qualifiedCount: 19,
      topCandidateScore: 89,
      openings: 2,
      requiredSkills: [
        { name: 'Linux OS', minThreshold: 75 },
        { name: 'Docker', minThreshold: 65 },
        { name: 'Networking', minThreshold: 70 },
      ],
    },
  ];

  const currentRole =
    openRoles.find((r) => r.id === selectedRole) || openRoles[0];

  const candidates = [
    {
      id: 'cand-1',
      name: 'Mahesh Ram.',
      department: 'Computer Science & Engineering',
      academicYear: 'B.Tech 2026–27',
      cgpa: '8.42',
      matchScore: 91,
      topRank: '#1 Ranked Candidate',
      status: 'Shortlisted' as const,
      skillsBreakdown: [
        {
          skill: 'Java',
          candidateLevel: 91,
          evidence: 'Project + Assessment',
          required: 80,
          met: true,
        },
        {
          skill: 'SQL',
          candidateLevel: 84,
          evidence: 'Assessment',
          required: 70,
          met: true,
        },
        {
          skill: 'REST APIs',
          candidateLevel: 78,
          evidence: 'Project',
          required: 70,
          met: true,
        },
        {
          skill: 'Spring Boot',
          candidateLevel: 61,
          evidence: 'Project',
          required: 60,
          met: true,
        },
      ],
      explainableSummary:
        'Exemplary core competency match. Candidate has cleared proctored institutional exam for Java (91) and verified database index tuning in SQL (84). Active repository commits audited by faculty.',
    },
    {
      id: 'cand-2',
      name: 'Ananya Sharma',
      department: 'Computer Science & Engineering',
      academicYear: 'B.Tech 2026–27',
      cgpa: '8.78',
      matchScore: 88,
      topRank: '#2 Ranked Candidate',
      status: 'Shortlisted' as const,
      skillsBreakdown: [
        {
          skill: 'Java',
          candidateLevel: 85,
          evidence: 'Assessment',
          required: 80,
          met: true,
        },
        {
          skill: 'SQL',
          candidateLevel: 88,
          evidence: 'Assessment + Course',
          required: 70,
          met: true,
        },
        {
          skill: 'REST APIs',
          candidateLevel: 74,
          evidence: 'Project',
          required: 70,
          met: true,
        },
        {
          skill: 'Spring Boot',
          candidateLevel: 58,
          evidence: 'Coursework',
          required: 60,
          met: false,
        },
      ],
      explainableSummary:
        'High database performance specialization. Demonstrates advanced PostgreSQL query analysis. Slight deficit in Spring Boot microservice deployment.',
    },
    {
      id: 'cand-3',
      name: 'Rohan Deshmukh',
      department: 'Information Technology',
      academicYear: 'B.Tech 2026–27',
      cgpa: '8.15',
      matchScore: 82,
      topRank: '#3 Ranked Candidate',
      status: 'Reviewing' as const,
      skillsBreakdown: [
        {
          skill: 'Java',
          candidateLevel: 80,
          evidence: 'Course + Project',
          required: 80,
          met: true,
        },
        {
          skill: 'SQL',
          candidateLevel: 72,
          evidence: 'Assessment',
          required: 70,
          met: true,
        },
        {
          skill: 'REST APIs',
          candidateLevel: 70,
          evidence: 'Project',
          required: 70,
          met: true,
        },
        {
          skill: 'Spring Boot',
          candidateLevel: 55,
          evidence: 'Lab Assignment',
          required: 60,
          met: false,
        },
      ],
      explainableSummary:
        'Meets baseline thresholds across Core Java and REST APIs. Suitable for second-round architectural assessment.',
    },
  ];

  const handleAction = (
    candidateName: string,
    actionType: string
  ) => {
    setToastMessage(
      `Action "${actionType}" dispatched for ${candidateName}. Institutional T&P Cell notified.`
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
              INDUSTRY TALENT CONSOLE
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              EXPLAINABLE CANDIDATE AUDIT
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Campus Talent Requisitions & Qualified Cohort
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Review verified student candidates ranked by transparent skill
            compatibility with your enterprise role requisitions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            Partner Entity:
          </span>

          <span className="text-xs font-bold text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded">
            TMR Group Ltd.
          </span>
        </div>
      </div>

      {/* Open Roles */}
      <div className="p-6 rounded-lg bg-white border border-slate-200 space-y-6">

        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            OPEN REQUISITIONS
          </span>

          <span className="text-xs text-emerald-600 font-mono">
            {openRoles.length} Active Positions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {openRoles.map((role) => {
            const isSelected = role.id === selectedRole;

            return (
              <div
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`p-5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-500 shadow-md ring-1 ring-emerald-500/20'
                    : 'bg-white border-slate-200 hover:border-emerald-200 hover:shadow-sm'
                }`}
              >

                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{role.organization}</span>
                    <span>{role.location}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {role.title}
                  </h3>
                </div>

                {/* Primary Metrics */}
                <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-slate-200">

                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">
                      QUALIFIED CANDIDATES
                    </span>

                    <span className="text-2xl font-mono font-bold text-slate-900 mt-0.5 block">
                      {role.qualifiedCount}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">
                      TOP CANDIDATE MATCH
                    </span>

                    <span className="text-2xl font-mono font-bold text-emerald-600 mt-0.5 block">
                      {role.topCandidateScore}%
                    </span>
                  </div>

                </div>

                <div className="flex items-center justify-between pt-1">

                  <span className="text-xs text-slate-600 font-mono">
                    {role.openings} Openings
                  </span>

                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    [ REVIEW CANDIDATES ]
                  </span>

                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Candidate Ranking */}
      <div className="space-y-4">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Candidate Compatibility Ranking: {currentRole.title}
            </h2>

            <p className="text-xs text-slate-600">
              Automated ranking calculated purely from verified institutional
              assessments, coursework grades, and code repositories.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-500">
            Showing 3 Verified Institutional Candidates
          </div>

        </div>

        {/* Candidate Cards */}
        <div className="space-y-4">

          {candidates.map((cand) => (
            <div
              key={cand.id}
              className="p-6 rounded-lg bg-white border border-slate-200 space-y-5 hover:border-emerald-200 hover:shadow-sm transition-all"
            >

              {/* Candidate Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">

                <div>

                  <div className="flex items-center gap-2 flex-wrap">

                    <h3 className="text-base font-bold text-slate-900">
                      {cand.name}
                    </h3>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {cand.topRank}
                    </span>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {cand.status}
                    </span>

                  </div>

                  <p className="text-xs text-slate-600 mt-1">
                    {cand.department} • {cand.academicYear} • CGPA:{' '}
                    <strong className="text-slate-900">
                      {cand.cgpa}
                    </strong>
                  </p>

                </div>

                <div className="flex items-center gap-4">

                  <div className="text-left sm:text-right">

                    <span className="text-[10px] font-mono uppercase text-slate-500 block">
                      COMPATIBILITY MATCH
                    </span>

                    <span className="text-2xl font-mono font-black text-emerald-600">
                      {cand.matchScore}%
                    </span>

                  </div>

                  <button
                    onClick={() => setSelectedCandidate(cand)}
                    className="bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200 hover:border-emerald-600 font-semibold text-xs px-4 py-2 rounded transition-colors"
                  >
                    Examine Profile
                  </button>

                </div>
              </div>

              {/* Competency Breakdown */}
              <div>

                <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold block mb-2">
                  VERIFIED COMPETENCY BREAKDOWN:
                </span>

                <div className="rounded bg-white border border-slate-200 overflow-x-auto">

                  <table className="w-full text-left text-xs">

                    <thead className="bg-slate-50 text-slate-500 font-mono uppercase text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">
                          REQUIRED SKILL
                        </th>

                        <th className="py-2.5 px-4 text-center">
                          CANDIDATE LEVEL
                        </th>

                        <th className="py-2.5 px-4 text-center">
                          MIN THRESHOLD
                        </th>

                        <th className="py-2.5 px-4">
                          EVIDENCE SOURCE
                        </th>

                        <th className="py-2.5 px-4 text-right">
                          STATUS
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200 font-mono">

                      {cand.skillsBreakdown.map((item) => (
                        <tr
                          key={item.skill}
                          className="hover:bg-slate-50"
                        >

                          <td className="py-2.5 px-4 font-sans font-bold text-slate-900">
                            {item.skill}
                          </td>

                          <td className="py-2.5 px-4 text-center font-bold text-emerald-600">
                            {item.candidateLevel}
                          </td>

                          <td className="py-2.5 px-4 text-center text-slate-500">
                            {item.required}
                          </td>

                          <td className="py-2.5 px-4 font-sans text-slate-600">
                            {item.evidence}
                          </td>

                          <td className="py-2.5 px-4 text-right">
                            {item.met ? (
                              <span className="text-emerald-600 text-xs font-bold">
                                ✓ Met
                              </span>
                            ) : (
                              <span className="text-amber-600 text-xs font-bold">
                                △ Delta
                              </span>
                            )}
                          </td>

                        </tr>
                      ))}

                    </tbody>
                  </table>

                </div>
              </div>

              {/* Explainable Matching */}
              <div className="p-3 rounded bg-slate-50 border border-slate-200 text-xs">

                <span className="text-[10px] font-mono uppercase text-emerald-600 font-semibold block mb-1">
                  EXPLAINABLE MATCH AUDIT:
                </span>

                <p className="text-slate-600 leading-relaxed">
                  "{cand.explainableSummary}"
                </p>

              </div>

              {/* Recruiter Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">

                <div className="flex items-center gap-2">

                  <button
                    onClick={() =>
                      handleAction(
                        cand.name,
                        'Schedule Technical Interview'
                      )
                    }
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3.5 py-1.5 rounded transition-colors"
                  >
                    Schedule Interview
                  </button>

                  <button
                    onClick={() =>
                      handleAction(
                        cand.name,
                        'Shortlist to Hiring Manager'
                      )
                    }
                    className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 px-3.5 py-1.5 rounded transition-colors"
                  >
                    Confirm Shortlist
                  </button>

                </div>

                <span className="text-[11px] font-mono text-slate-500">
                  NOC Status: Pre-cleared for 6-Month Internship
                </span>

              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Candidate Profile Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">

          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-2xl">

            <div className="p-6 border-b border-slate-200 flex items-start justify-between gap-4">

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 font-semibold">
                  VERIFIED CANDIDATE PROFILE
                </span>

                <h2 className="text-xl font-bold text-slate-900 mt-1">
                  {selectedCandidate.name}
                </h2>

                <p className="text-sm text-slate-600 mt-1">
                  {selectedCandidate.department}
                </p>
              </div>

              <button
                onClick={() => setSelectedCandidate(null)}
                className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded px-2 py-1 text-lg"
              >
                ×
              </button>

            </div>

            <div className="p-6 space-y-5">

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <span className="text-[10px] font-mono uppercase text-slate-500">
                    CGPA
                  </span>

                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {selectedCandidate.cgpa}
                  </p>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <span className="text-[10px] font-mono uppercase text-emerald-700">
                    COMPATIBILITY
                  </span>

                  <p className="text-2xl font-bold text-emerald-700 mt-1">
                    {selectedCandidate.matchScore}%
                  </p>
                </div>

              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">

                <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">
                  EXPLAINABLE MATCH SUMMARY
                </span>

                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {selectedCandidate.explainableSummary}
                </p>

              </div>

              <button
                onClick={() => {
                  handleAction(
                    selectedCandidate.name,
                    'Schedule Technical Interview'
                  );
                  setSelectedCandidate(null);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg transition-colors"
              >
                Schedule Technical Interview
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
