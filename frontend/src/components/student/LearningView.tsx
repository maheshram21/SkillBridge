import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StudentProfile } from '../../types';

interface LearningViewProps {
  student: StudentProfile;
  onNavigate: (view: string) => void;
  onLaunchAssessment: (skillName: string) => void;
  onSkillBoost: (skillName: string, amount: number) => void;
}

export const LearningView: React.FC<LearningViewProps> = ({
  student,
  onNavigate,
  onLaunchAssessment,
  onSkillBoost,
}) => {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const bridgingModules = [
    {
      id: 'mod-1',
      title: 'Enterprise Spring Boot 3 & Microservices Acceleration',
      provider: 'SkillBridge & TMR Group Joint Curriculum',
      category: 'Enterprise Frameworks',
      duration: '3 Weeks • Self-Paced',
      competencyGain: '+23 Competency Points in Spring Boot',
      targetGap: 'Closes primary gap for Tier-1 Product Engineering drives',
      prerequisites: 'Core Java & OOP (Verified ✓)',
      syllabus: [
        'Spring Boot 3.x Starter & Dependency Injection Internals',
        'Data Persistence with Spring Data JPA & Hibernate Caching',
        'RESTful API Controller Design & OpenAPI 3.0 Specs',
        'OAuth2 Resource Server Security with JWT Filters',
        'Actuator Metrics, Micrometer & Prometheus Observability',
        'Building Docker Images with Cloud Native Buildpacks',
      ],
      impact: 'Qualifies student for 18 additional active corporate drives',
    },
    {
      id: 'mod-2',
      title: 'SQL Performance Tuning & Relational Query Optimization',
      provider: 'University Database Systems Laboratory',
      category: 'Data Persistence',
      duration: '1 Week • Diagnostic & Lab Practical',
      competencyGain: '+12 Competency Points in SQL',
      targetGap: 'Bridges indexing and execution plan profiling gap',
      prerequisites: 'Relational DB Basics (Verified ✓)',
      syllabus: [
        'B-Tree Index Depth, Composite Key Ordering & Covering Indexes',
        'Parsing EXPLAIN ANALYZE Output & Eliminating Seq Scans',
        'Window Functions, Common Table Expressions (CTEs) & Aggregations',
        'ACID Isolation Levels, Dirty Reads & Row-Level Locking',
      ],
      impact: 'Direct requirement for Morgan Stanley & TMR Group technical tests',
    },
    {
      id: 'mod-3',
      title: 'Practical Capstone: Authenticated REST API with JWT',
      provider: 'Faculty Code Review Sandbox (Dr. K. Ramanathan)',
      category: 'System Architecture',
      duration: '2 Weeks • Practical Project Submission',
      competencyGain: '+12 Competency Points in REST APIs',
      targetGap: 'Provides audited GitHub code repository artifact',
      prerequisites: 'Java Spring / Node.js (Verified ✓)',
      syllabus: [
        'Designing REST Resource Endpoints with RFC 7807 Error Bodies',
        'Stateful vs Stateless Auth with Access & Refresh Token Rotation',
        'Writing Automated Integration Tests with Testcontainers & MockMvc',
      ],
      impact: 'Creates an audited project evidence artifact for your digital portfolio',
    },
  ];

  const handleComplete = (mod: (typeof bridgingModules)[number]) => {
    if (completedModules.includes(mod.id)) return;

    setCompletedModules((prev) => [...prev, mod.id]);

    if (mod.id === 'mod-1') onSkillBoost('Spring Boot', 23);
    if (mod.id === 'mod-2') onSkillBoost('SQL', 12);
    if (mod.id === 'mod-3') onSkillBoost('REST APIs', 12);

    setToastMessage(
      `Module "${mod.title}" completed! ${mod.competencyGain} added to your record.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 text-slate-900 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              SKILL DEVELOPMENT
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              BRIDGING INTERVENTIONS
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Curriculum Bridging & Skill Development
          </h1>

          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Targeted training modules and hands-on project briefs curated by
            industry recruitment partners to convert competency deficits into
            verified qualifications.
          </p>
        </div>

        <button
          onClick={() => onNavigate('gap')}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 font-mono whitespace-nowrap transition-colors"
        >
          View Skill Gap Radar →
        </button>
      </div>

      {/* Bridging Modules */}
      <div className="space-y-6">
        {bridgingModules.map((mod, idx) => {
          const isDone = completedModules.includes(mod.id);

          return (
            <div
              key={mod.id}
              className="p-6 rounded-xl bg-white border border-slate-200 space-y-6 shadow-sm hover:border-emerald-200 transition-colors"
            >

              {/* Module Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200">

                <div>
                  <div className="flex flex-wrap items-center gap-2">

                    <span className="text-xs font-mono font-bold text-slate-500">
                      ACTION 0{idx + 1}
                    </span>

                    <span className="text-[10px] font-mono uppercase px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      {mod.category}
                    </span>

                    <span className="text-[10px] font-mono text-slate-500">
                      {mod.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-2">
                    {mod.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2">
                    Provider:{' '}
                    <strong className="text-slate-800">
                      {mod.provider}
                    </strong>
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">
                    PROJECTED BENEFIT
                  </span>

                  <span className="text-sm font-mono font-bold text-emerald-600">
                    {mod.competencyGain}
                  </span>
                </div>
              </div>

              {/* WHY / IMPACT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">

                <div className="p-4 rounded-lg bg-amber-50 border border-amber-100 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-amber-700 font-semibold block">
                    TARGET GAP REMEDIATION
                  </span>

                  <p className="text-slate-700 leading-relaxed">
                    {mod.targetGap}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-100 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-700 font-semibold block">
                    EMPLOYABILITY IMPACT
                  </span>

                  <p className="text-slate-700 leading-relaxed">
                    {mod.impact}
                  </p>
                </div>
              </div>

              {/* Syllabus */}
              <div className="space-y-3">

                <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold block">
                  PRACTICAL LEARNING OBJECTIVES & LAB ASSIGNMENTS
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

                  {mod.syllabus.map((syl, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex items-start gap-2 font-mono text-[11px] hover:bg-slate-100 transition-colors"
                    >
                      <span className="text-emerald-600 font-bold shrink-0">
                        {i + 1}.
                      </span>

                      <span>{syl}</span>
                    </div>
                  ))}

                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <span className="text-xs text-slate-500 font-mono">
                  Prerequisites: {mod.prerequisites}
                </span>

                <div className="flex flex-wrap items-center gap-3">

                  {isDone ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold">
                      <CheckCircle2 className="h-4 w-4" />
                      Module Completed & Verified
                    </span>
                  ) : (
                    <>
                      {mod.id === 'mod-2' && (
                        <button
                          onClick={() => onLaunchAssessment('SQL')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors shadow-sm"
                        >
                          Launch Fast Diagnostic Test
                        </button>
                      )}

                      <button
                        onClick={() => handleComplete(mod)}
                        className="bg-white hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-300 font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors"
                      >
                        Enroll & Mark Complete
                      </button>
                    </>
                  )}

                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
