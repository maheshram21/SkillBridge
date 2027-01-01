import React, { useState } from 'react';
import { SkillMatchVisualizer } from '../common/SkillMatchVisualizer';
import { StudentProfile } from '../../types';

interface SkillGapViewProps {
  student: StudentProfile;
  onNavigate: (view: string) => void;
  onLaunchAssessment: (skillName: string) => void;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({
  student,
  onNavigate,
  onLaunchAssessment,
}) => {
  const [selectedTargetRole, setSelectedTargetRole] = useState<string>(
    'Software Engineer (Backend)'
  );

  const targetRoleOptions = [
    'Software Engineer (Backend)',
    'Full Stack Developer',
    'Cloud Systems Associate',
    'Data Platform Engineer',
  ];

  const gapAnalysisList = [
    {
      skill: 'Spring Boot 3.x Architecture',
      current: 42,
      required: 65,
      delta: 23,
      criticality: 'High Priority' as const,
      reason:
        'Enterprise backend recruiting partners require production microservice fluency, JPA caching, and actuator health metrics.',
      recommendedAction:
        'Join University–Industry Spring Boot Bridging Module (4 Weeks)',
      actionView: 'learning',
    },
    {
      skill: 'SQL & Query Index Optimization',
      current: 63,
      required: 75,
      delta: 12,
      criticality: 'High Priority' as const,
      reason:
        'Technical rounds test multi-table joins, subqueries, and execution plan profiling using EXPLAIN ANALYZE to eliminate table scans.',
      recommendedAction:
        'Take 15-Minute Timed Query Optimization Assessment',
      actionView: 'assessment',
    },
    {
      skill: 'REST API Design & OAuth2 Security',
      current: 58,
      required: 70,
      delta: 12,
      criticality: 'Medium Priority' as const,
      reason:
        'Required for microservice inter-service communication and client API token validation using JWT and OpenAPI 3.0.',
      recommendedAction: 'Build Authenticated Capstone REST Project',
      actionView: 'learning',
    },
    {
      skill: 'System Design & Distributed Caching',
      current: 50,
      required: 65,
      delta: 15,
      criticality: 'Medium Priority' as const,
      reason:
        'Understanding horizontal scalability, Redis caching layers, and load balancing fundamentals is tested in technical interviews.',
      recommendedAction:
        'Review System Design Case Studies & Faculty Mock Session',
      actionView: 'learning',
    },
    {
      skill: 'Docker & Containerized Microservices',
      current: 45,
      required: 60,
      delta: 15,
      criticality: 'Medium Priority' as const,
      reason:
        'Modern development teams expect engineers to run and debug multi-container environments using Docker Compose.',
      recommendedAction: 'Complete Cloud DevOps Workshop Practical',
      actionView: 'learning',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">
      {/* =====================================================
          HEADER
          ===================================================== */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              SKILL GAP ENGINE
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-amber-600 font-semibold uppercase">
              COMPETENCY DELTA DIAGNOSTIC
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Target Role Competency Gap Analysis
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Detailed breakdown of specific competency deficits separating your
            current verified abilities from corporate hiring bars.
          </p>
        </div>

        {/* Target Role Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            Target Role:
          </span>

          <select
            value={selectedTargetRole}
            onChange={(e) => setSelectedTargetRole(e.target.value)}
            className="bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 font-medium"
          >
            {targetRoleOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* =====================================================
          ROLE OVERVIEW
          ===================================================== */}
      <div className="p-6 rounded-xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-6 shadow-sm">
        {/* Readiness */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            ROLE READINESS
          </span>

          <span className="text-3xl font-mono font-bold text-slate-900 mt-1 block">
            76%
          </span>

          <span className="text-xs text-emerald-600 font-medium">
            8 of 11 Competencies Met
          </span>
        </div>

        {/* Bottleneck */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            PRIMARY BOTTLENECK
          </span>

          <span className="text-lg font-bold text-amber-600 mt-1 block">
            Spring Boot (+23 Gap)
          </span>

          <span className="text-xs text-slate-600">
            Blocks Tier-1 Product Companies
          </span>
        </div>

        {/* Time */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            TIME TO RECTIFY
          </span>

          <span className="text-lg font-bold text-slate-900 mt-1 block">
            3–4 Weeks
          </span>

          <span className="text-xs text-emerald-600 font-medium">
            Self-Paced Bridging Program
          </span>
        </div>

        {/* Impact */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            EMPLOYABILITY IMPACT
          </span>

          <span className="text-lg font-bold text-emerald-600 mt-1 block">
            +18 Positions
          </span>

          <span className="text-xs text-slate-600">
            Unlocked Upon Gap Closure
          </span>
        </div>
      </div>

      {/* =====================================================
          SKILL MATCH ENGINE
          ===================================================== */}
      <SkillMatchVisualizer student={student} />

      {/* =====================================================
          IDENTIFIED GAPS
          ===================================================== */}
      <div className="space-y-4">
        <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
          IDENTIFIED COMPETENCY DEFICITS ({gapAnalysisList.length})
        </span>

        <div className="space-y-4">
          {gapAnalysisList.map((item) => (
            <div
              key={item.skill}
              className="p-6 rounded-xl bg-white border border-slate-200 space-y-4 hover:border-emerald-300 hover:shadow-sm transition-all"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-slate-900">
                    {item.skill}
                  </h3>

                  <span
                    className={`text-[10px] font-mono px-2 py-1 rounded font-bold ${
                      item.criticality === 'High Priority'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {item.criticality}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-slate-600">
                    Current: {item.current}
                  </span>

                  <span className="text-slate-400">/</span>

                  <span className="text-emerald-600 font-semibold">
                    Target: {item.required}
                  </span>

                  <span className="px-2 py-1 rounded bg-amber-50 border border-amber-200 text-amber-700 font-bold ml-2">
                    GAP +{item.delta}
                  </span>
                </div>
              </div>

              {/* Progress Gauge */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Current competency</span>
                  <span>Target threshold: {item.required}%</span>
                </div>

                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden relative border border-slate-200">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${item.current}%` }}
                  />

                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-10"
                    style={{ left: `${item.required}%` }}
                    title={`Target: ${item.required}%`}
                  />
                </div>

                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>{item.current}% current</span>
                  <span>{item.required}% required</span>
                </div>
              </div>

              {/* Reason + Action */}
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">
                    WHY THIS MATTERS
                  </span>

                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    {item.reason}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-sm text-slate-700">
                    <span className="font-semibold">Recommended action: </span>

                    <strong className="text-emerald-700">
                      {item.recommendedAction}
                    </strong>
                  </div>

                  {item.actionView === 'assessment' ? (
                    <button
                      onClick={() => onLaunchAssessment('SQL')}
                      className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded transition-colors shadow-sm"
                    >
                      Launch Assessment →
                    </button>
                  ) : (
                    <button
                      onClick={() => onNavigate('learning')}
                      className="shrink-0 bg-white hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-300 font-semibold text-xs px-4 py-2 rounded transition-colors"
                    >
                      Enroll in Module →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
