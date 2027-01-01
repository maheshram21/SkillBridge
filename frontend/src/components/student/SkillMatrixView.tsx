import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  FileCheck2,
  Code,
  Award,
  BookOpen,
  Filter,
  ArrowUpDown,
  Search,
} from 'lucide-react';
import { StudentProfile } from '../../types';

interface SkillMatrixViewProps {
  student: StudentProfile;
  onNavigate: (view: string) => void;
  onLaunchAssessment: (skillName: string) => void;
}

export const SkillMatrixView: React.FC<SkillMatrixViewProps> = ({
  student,
  onNavigate,
  onLaunchAssessment,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selectedSkillDetail, setSelectedSkillDetail] = useState<any | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Explicit Skill Matrix matching exact user specs
  const skillsMatrix = [
    {
      id: 'sk-1',
      skill: 'Java',
      category: 'Programming',
      current: 82,
      required: 80,
      evidenceList: [
        'Assessment (Score: 88%)',
        'Project (Inventory Management System)',
      ],
      evidenceSummary: 'Assessment + Project',
      status: 'READY' as const,
      verifier: 'Dr. K. Ramanathan (Dept. Faculty)',
      lastAudit: '28 Aug 2026',
      proofDetails:
        'Passed timed proctored coding assessment on OOP, Collections, Multithreading (88/100). GitHub repo audited for Spring Boot REST API integration.',
    },
    {
      id: 'sk-2',
      skill: 'SQL',
      category: 'Data Persistence',
      current: 63,
      required: 75,
      evidenceList: ['Assessment (Mid-Semester Exam)'],
      evidenceSummary: 'Assessment',
      status: 'IMPROVE' as const,
      verifier: 'Automated Academic Testing Matrix',
      lastAudit: '15 Aug 2026',
      proofDetails:
        'Basic CRUD and joins verified. Deficit identified in complex CTEs, window functions, and B-tree indexing query optimization.',
    },
    {
      id: 'sk-3',
      skill: 'Git',
      category: 'Tools & DevOps',
      current: 84,
      required: 70,
      evidenceList: ['Project (Enterprise Repository Workflows)'],
      evidenceSummary: 'Project',
      status: 'READY' as const,
      verifier: 'GitHub Campus Program Integration',
      lastAudit: '02 Sep 2026',
      proofDetails:
        'Demonstrated trunk-based branching, rebasing, pull request review etiquette, and merge conflict resolution across 46 commits.',
    },
    {
      id: 'sk-4',
      skill: 'Spring Boot',
      category: 'Enterprise Frameworks',
      current: 42,
      required: 65,
      evidenceList: ['Project (Coursework Prototype)'],
      evidenceSummary: 'Project',
      status: 'IMPROVE' as const,
      verifier: 'Laboratory Mentor Review',
      lastAudit: '12 Aug 2026',
      proofDetails:
        'Basic controllers created. Lacks production microservice patterns, database connection pooling, and JWT authorization filters.',
    },
    {
      id: 'sk-5',
      skill: 'Data Structures & Algorithms',
      category: 'Core Computer Science',
      current: 80,
      required: 75,
      evidenceList: [
        'Assessment (Score: 84%)',
        'Course (CS-201 Grade: A)',
      ],
      evidenceSummary: 'Assessment + Course',
      status: 'READY' as const,
      verifier: 'Academic Examination Board',
      lastAudit: '20 Jul 2026',
      proofDetails:
        'Demonstrated asymptotic analysis, balanced search trees, graph traversals, and dynamic programming.',
    },
    {
      id: 'sk-6',
      skill: 'REST APIs',
      category: 'System Architecture',
      current: 58,
      required: 70,
      evidenceList: ['Course (Web Technologies Lab)'],
      evidenceSummary: 'Coursework',
      status: 'IMPROVE' as const,
      verifier: 'Department Laboratory Evaluation',
      lastAudit: '10 Aug 2026',
      proofDetails:
        'Endpoint CRUD operations implemented. Missing API rate limiting, RFC 7807 problem details error format, and automated contract testing.',
    },
    {
      id: 'sk-7',
      skill: 'Docker & Containerization',
      category: 'Tools & DevOps',
      current: 45,
      required: 60,
      evidenceList: ['Certification (Coursera / Cloud Native)'],
      evidenceSummary: 'Certification',
      status: 'IMPROVE' as const,
      verifier: 'Third-Party Verified Credential',
      lastAudit: '01 Jun 2026',
      proofDetails:
        'Understands container isolation and Dockerfile writing. Requires practical multi-stage build optimization and Compose orchestration.',
    },
    {
      id: 'sk-8',
      skill: 'System Design Fundamentals',
      category: 'System Architecture',
      current: 50,
      required: 65,
      evidenceList: ['Faculty verification (Mock Interview)'],
      evidenceSummary: 'Faculty verification',
      status: 'IMPROVE' as const,
      verifier: 'Prof. S. Narayanan (T&P Cell)',
      lastAudit: '04 Sep 2026',
      proofDetails:
        'Solid architectural intuition on horizontal scaling and load balancers. Needs remediation on distributed caching (Redis) and CAP theorem tradeoffs.',
    },
  ];

  const filteredSkills = skillsMatrix.filter((item) => {
    const matchesCategory =
      filterCategory === 'All' || item.category === filterCategory;

    const matchesSearch =
      item.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.evidenceSummary
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const categories = [
    'All',
    'Programming',
    'Data Persistence',
    'Tools & DevOps',
    'Core Computer Science',
    'System Architecture',
  ];

  const readyCount = skillsMatrix.filter(
    (s) => s.status === 'READY'
  ).length;

  const improveCount = skillsMatrix.filter(
    (s) => s.status === 'IMPROVE'
  ).length;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">
      {/* =====================================================
          HEADER
          ===================================================== */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              SKILL MAPPING ENGINE
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              INSTITUTIONAL AUDIT TRAIL
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Verified Skill Competency Matrix
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Every competency is mapped directly to empirical evidence from
            proctored assessments, course transcripts, audited code
            repositories, and faculty endorsements.
          </p>
        </div>

        {/* Readiness Pill Badge */}
        <div className="flex items-center gap-3 bg-white border border-slate-200 p-3 rounded-lg text-xs font-mono shadow-sm">
          <div className="text-left">
            <span className="text-[10px] text-slate-500 block">
              COMPETENCY STATUS
            </span>

            <span className="font-bold text-emerald-600">
              {readyCount} READY
            </span>

            <span className="text-slate-400"> / </span>

            <span className="font-bold text-amber-600">
              {improveCount} IMPROVE
            </span>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <button
            onClick={() => onNavigate('gap')}
            className="text-emerald-600 hover:text-emerald-700 font-sans font-semibold underline"
          >
            Compare vs Industry →
          </button>
        </div>
      </div>

      {/* =====================================================
          FILTER + SEARCH
          ===================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                filterCategory === cat
                  ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'bg-white text-slate-700 hover:text-emerald-700 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />

          <input
            type="text"
            placeholder="Search competency or evidence..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 font-medium"
          />
        </div>
      </div>

      {/* =====================================================
          SKILL TABLE
          ===================================================== */}
      <div className="rounded-lg bg-white border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-mono uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-5">SKILL</th>
                <th className="py-3 px-4 text-center">CURRENT</th>
                <th className="py-3 px-4 text-center">REQUIRED</th>
                <th className="py-3 px-5">EVIDENCE SOURCE</th>
                <th className="py-3 px-4 text-center">STATUS</th>
                <th className="py-3 px-5 text-right">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredSkills.map((item) => {
                const isReady = item.status === 'READY';

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition-colors group cursor-pointer"
                    onClick={() => setSelectedSkillDetail(item)}
                  >
                    {/* SKILL */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">
                          {item.skill}
                        </span>

                        <span className="text-[10px] font-mono text-slate-500">
                          [{item.category}]
                        </span>
                      </div>
                    </td>

                    {/* CURRENT */}
                    <td className="py-4 px-4 text-center font-mono font-bold text-sm">
                      <span
                        className={
                          isReady
                            ? 'text-emerald-600'
                            : 'text-slate-700'
                        }
                      >
                        {item.current}
                      </span>
                    </td>

                    {/* REQUIRED */}
                    <td className="py-4 px-4 text-center font-mono font-semibold text-sm text-slate-600">
                      {item.required}
                    </td>

                    {/* EVIDENCE */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2">
                        <ShieldCheck
                          className={`h-4 w-4 shrink-0 ${
                            isReady
                              ? 'text-emerald-600'
                              : 'text-slate-400'
                          }`}
                        />

                        <span className="text-slate-700 font-medium">
                          {item.evidenceSummary}
                        </span>

                        <span className="text-[10px] text-emerald-600 underline font-mono ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          View Proof
                        </span>
                      </div>
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded font-mono text-[10px] font-bold tracking-wider ${
                          isReady
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="py-4 px-5 text-right">
                      {isReady ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSkillDetail(item);
                          }}
                          className="text-xs text-slate-600 hover:text-emerald-700 font-medium"
                        >
                          Audit Record
                        </button>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onLaunchAssessment(item.skill);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3 py-1.5 rounded transition-colors shadow-sm"
                        >
                          Close Gap
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredSkills.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-500"
                  >
                    No competencies found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =====================================================
          VERIFICATION EVIDENCE MODAL
          ===================================================== */}
      {selectedSkillDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block font-semibold">
                  AUDITED CREDENTIAL DOSSIER
                </span>

                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  {selectedSkillDetail.skill}
                </h3>
              </div>

              <span
                className={`font-mono text-xs font-bold px-2.5 py-1 rounded ${
                  selectedSkillDetail.status === 'READY'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {selectedSkillDetail.status}
              </span>
            </div>

            {/* Score */}
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 rounded bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">
                    CURRENT SCORE
                  </span>

                  <span className="text-lg font-mono font-bold text-slate-900">
                    {selectedSkillDetail.current} / 100
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">
                    REQUIRED THRESHOLD
                  </span>

                  <span className="text-lg font-mono font-bold text-emerald-600">
                    {selectedSkillDetail.required} / 100
                  </span>
                </div>
              </div>

              {/* Proof */}
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block font-semibold mb-1">
                  EMPIRICAL PROOF & ARTIFACTS
                </span>

                <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded border border-slate-200">
                  {selectedSkillDetail.proofDetails}
                </p>
              </div>

              {/* Verification */}
              <div className="flex items-center justify-between text-slate-500 text-[11px] pt-1">
                <span>
                  Verified by:{' '}
                  <strong className="text-slate-900">
                    {selectedSkillDetail.verifier}
                  </strong>
                </span>

                <span>
                  Audited: {selectedSkillDetail.lastAudit}
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedSkillDetail(null)}
                className="px-4 py-2 rounded text-xs text-slate-600 hover:text-emerald-700 transition-colors"
              >
                Dismiss
              </button>

              {selectedSkillDetail.status !== 'READY' && (
                <button
                  onClick={() => {
                    const skill = selectedSkillDetail.skill;
                    setSelectedSkillDetail(null);
                    onLaunchAssessment(skill);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded transition-colors shadow-sm"
                >
                  Take Skill Exam
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
