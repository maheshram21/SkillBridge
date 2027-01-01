import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  AlertCircle,
  TrendingUp,
  Sparkles,
  Award,
  BookOpen,
  Code,
  FileCheck,
  Briefcase,
  ChevronRight,
  ExternalLink,
  Check,
} from 'lucide-react';
import { StudentProfile } from '../../types';
import { ActivityFeed } from '../common/ActivityFeed';

interface StudentHomeProps {
  student: StudentProfile;
  onNavigate: (view: string) => void;
  onLaunchAssessment: (skillName: string) => void;
  onSkillBoost: (skillName: string, amount: number) => void;
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  student,
  onNavigate,
  onLaunchAssessment,
  onSkillBoost,
}) => {
  const [selectedTargetRole, setSelectedTargetRole] = useState<string>('Software Engineer (Backend)');
  const [activeGapFilter, setActiveGapFilter] = useState<string | null>(null);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const targetRoles = [
    {
      title: 'Software Engineer (Backend)',
      preparedness: 76,
      metCompetencies: 8,
      totalCompetencies: 11,
      openOpportunities: 42,
    },
    {
      title: 'Full Stack Developer',
      preparedness: 68,
      metCompetencies: 7,
      totalCompetencies: 12,
      openOpportunities: 56,
    },
    {
      title: 'Cloud Solutions Associate',
      preparedness: 54,
      metCompetencies: 5,
      totalCompetencies: 10,
      openOpportunities: 31,
    },
    {
      title: 'Data & ML Systems Engineer',
      preparedness: 62,
      metCompetencies: 6,
      totalCompetencies: 10,
      openOpportunities: 28,
    },
  ];

  const currentRoleConfig =
    targetRoles.find((r) => r.title === selectedTargetRole) || targetRoles[0];

  // Dynamic Skill Gap items for the selected target role
  const skillGaps = [
    {
      id: 'sql',
      skill: 'SQL & Query Optimization',
      shortName: 'SQL',
      current: 63,
      required: 75,
      gap: 12,
      industryBenchmark: '75th Percentile (Production Schema Indexing & EXPLAIN Plans)',
      impact: 'Unlocks 9 active backend internship drives',
      recommendedActionId: 'act-1',
      category: 'Data Persistence',
    },
    {
      id: 'rest',
      skill: 'REST APIs & Security',
      shortName: 'REST APIs',
      current: 58,
      required: 70,
      gap: 12,
      industryBenchmark: '70th Percentile (JWT Auth, Rate Limiting & OpenAPI Spec)',
      impact: 'Required by TMR Group & Morgan Stanley',
      recommendedActionId: 'act-2',
      category: 'System Architecture',
    },
    {
      id: 'spring',
      skill: 'Spring Boot Architecture',
      shortName: 'Spring Boot',
      current: 42,
      required: 65,
      gap: 23,
      industryBenchmark: '65th Percentile (Microservices, JPA Caching & Actuator)',
      impact: 'Primary blocker for Tier-1 Product Engineering roles',
      recommendedActionId: 'act-3',
      category: 'Enterprise Frameworks',
    },
  ];

  // Recommended next actions with clear "WHY"
  const recommendedActions = [
    {
      id: 'act-1',
      number: '01',
      skillId: 'sql',
      title: 'Complete SQL & Database Optimization Assessment',
      why: 'Completing this proctored diagnostic verifies your query tuning capabilities and makes you eligible for 9 additional active opportunities.',
      impactText: '+12 Competency Points • Verified by T&P Cell',
      timeEstimate: '15 mins proctored',
      actionLabel: 'Take Assessment',
      onAction: () => {
        onLaunchAssessment('SQL');
      },
    },
    {
      id: 'act-2',
      number: '02',
      skillId: 'rest',
      title: 'Build Authenticated REST API Capstone Project',
      why: 'Corporate recruiters prioritize verifiable GitHub code reviews over textbook credentials. Implements JWT & Swagger documentation.',
      impactText: '+12 Competency Points • Faculty Code Audit',
      timeEstimate: 'Laboratory Practical',
      actionLabel: 'View Project Spec',
      onAction: () => {
        onNavigate('learning');
      },
    },
    {
      id: 'act-3',
      number: '03',
      skillId: 'spring',
      title: 'Join University–Industry Spring Boot Bridging Module',
      why: 'Organized jointly with TMR Group to bridge enterprise microservice requirements before the campus recruitment window opens.',
      impactText: '+23 Competency Points • Closes Largest Skill Gap',
      timeEstimate: '3 Week Module (Self-Paced)',
      actionLabel: 'Enroll in Module',
      onAction: () => {
        onSkillBoost('Spring Boot', 20);
        setActionSuccessMessage(
          'Enrolled in Spring Boot Enterprise Bridging Module! +20 Competency boost queued into your academic record.'
        );
        setTimeout(() => setActionSuccessMessage(null), 5000);
      },
    },
  ];

  // Career progression nodes
  const progressionMilestones = [
    {
      id: 'assessment',
      label: 'ASSESSMENT',
      status: 'completed' as const,
      evidence: 'Diagnostic Exam Cleared (Score: 84%)',
      date: 'Aug 2026',
    },
    {
      id: 'skills',
      label: 'SKILLS',
      status: 'completed' as const,
      evidence: '8 of 11 Core Competencies Verified',
      date: 'Aug 2026',
    },
    {
      id: 'project',
      label: 'PROJECT',
      status: 'completed' as const,
      evidence: 'Inventory Management API (Audited)',
      date: 'Sep 2026',
    },
    {
      id: 'internship',
      label: 'INTERNSHIP',
      status: 'in_progress' as const,
      evidence: '3 Active Applications Under Review',
      date: 'Ongoing',
    },
    {
      id: 'placement',
      label: 'PLACEMENT',
      status: 'pending' as const,
      evidence: 'Targeting Campus Drive Window Oct 2026',
      date: 'Upcoming',
    },
  ];

  return (
    <div className="student-shell min-h-screen max-w-7xl mx-auto space-y-12 bg-slate-50 pb-16 p-4 text-slate-900">
      {/* Toast Notification */}
      {actionSuccessMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#ECECE5] border border-emerald-500/60 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-medium">{actionSuccessMessage}</span>
        </div>
      )}

      <ActivityFeed />

      {/* ========================================================================= */}
      {/* SECTION 1: HERO - WHERE AM I? & WHERE DO I WANT TO GO?                    */}
      {/* ========================================================================= */}
      <section className="pt-2">
        {/* Subtle Breadcrumb & Status */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373]">
            B.TECH COMPUTER SCIENCE & ENGINEERING
          </span>
          <span className="text-[#737373]">•</span>
          <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            ACADEMIC YEAR 2026–27
          </span>
        </div>

        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Greeting & Target Definition */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                GOOD EVENING, MAHESH RAM
              </h1>
              <p className="text-sm sm:text-base text-[#525252] mt-2 font-normal leading-relaxed">
                Your competencies have been benchmarked against live industry recruitment criteria for 
                National Institutional Placement eligibility.
              </p>
            </div>

            {/* Target Role Selector Panel */}
            <div className="p-6 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2E2DA]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#737373] font-semibold">
                  YOUR CURRENT TARGET ROLE
                </span>
                <select
                  value={selectedTargetRole}
                  onChange={(e) => setSelectedTargetRole(e.target.value)}
                  className="bg-[#F3F3EE] border border-[#DEDED5] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
                >
                  {targetRoles.map((r) => (
                    <option key={r.title} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Editorial Stat Display */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl sm:text-6xl font-black text-white tracking-tight font-mono">
                      {currentRoleConfig.preparedness}%
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                      Prepared
                    </span>
                  </div>
                  <p className="text-sm text-[#525252] mt-2">
                    You currently meet{' '}
                    <strong className="text-white font-semibold">
                      {currentRoleConfig.metCompetencies} of {currentRoleConfig.totalCompetencies}
                    </strong>{' '}
                    required competencies for this role.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:items-end gap-2">
                  <button
                    id="hero-view-skill-gap-btn"
                    onClick={() => onNavigate('gap')}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded transition-colors shadow-xs"
                  >
                    <span>VIEW SKILL GAP</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-[11px] text-[#737373] font-mono">
                    {currentRoleConfig.openOpportunities} Active Opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Career Progression Signature */}
          <div className="lg:col-span-5 p-6 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E2DA] mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#737373] font-semibold">
                CAREER PROGRESSION PIPELINE
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase">
                Step 3 of 5
              </span>
            </div>

            {/* The Visual Signature: Clean vertical typographic progression */}
            <div className="space-y-0 relative py-2 pl-2">
              {progressionMilestones.map((step, idx) => {
                const isLast = idx === progressionMilestones.length - 1;
                const isDone = step.status === 'completed';
                const isCurrent = step.status === 'in_progress';

                return (
                  <div key={step.id} className="relative flex items-start gap-4 pb-6 group">
                    {/* Vertical Connecting Line */}
                    {!isLast && (
                      <div
                        className={`absolute left-3 top-5 bottom-0 w-px ${
                          isDone ? 'bg-emerald-500/40' : 'bg-[#E2E2DA]'
                        }`}
                      />
                    )}

                    {/* Milestone Node */}
                    <div className="relative z-10 shrink-0 mt-0.5">
                      {isDone ? (
                        <div className="h-6 w-6 rounded-full bg-emerald-950 border border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-xs shadow-xs">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                      ) : isCurrent ? (
                        <div className="h-6 w-6 rounded-full bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-xs animate-pulse">
                          <Circle className="h-2.5 w-2.5 fill-current" />
                        </div>
                      ) : (
                        <div className="h-6 w-6 rounded-full bg-[#F3F3EE] border border-[#DEDED5] text-[#737373] flex items-center justify-center font-bold text-xs">
                          <Circle className="h-2 w-2" />
                        </div>
                      )}
                    </div>

                    {/* Milestone Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-mono tracking-wider font-bold ${
                            isDone
                              ? 'text-white'
                              : isCurrent
                              ? 'text-emerald-400 font-extrabold'
                              : 'text-[#737373]'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="text-[10px] font-mono text-[#737373]">
                          {step.date}
                        </span>
                      </div>
                      <p className="text-xs text-[#525252] mt-0.5 leading-snug">
                        {step.evidence}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#E2E2DA] flex items-center justify-between text-[11px] text-[#737373]">
              <span>Next Target: Fall 2026 Campus Hiring Drive</span>
              <button
                onClick={() => onNavigate('portfolio')}
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                View Dossier →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: WHAT IS STOPPING ME? (SKILL GAP ANALYSIS)                      */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#E2E2DA]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] font-semibold block">
              DIAGNOSTIC QUESTION 03
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              WHAT IS HOLDING YOU BACK?
            </h2>
            <p className="text-xs sm:text-sm text-[#525252] mt-0.5">
              Exact competency deltas identified between your verified records and the industry benchmark for{' '}
              <span className="text-white font-medium">{selectedTargetRole}</span>.
            </p>
          </div>

          <button
            onClick={() => onNavigate('gap')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 shrink-0"
          >
            <span>Examine Full Competency Radar</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Distinctive Gap Comparison Table & Delta Gauges */}
        <div className="rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] overflow-hidden divide-y divide-[#E2E2DA]">
          {skillGaps.map((item) => {
            const isSelected = activeGapFilter === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setActiveGapFilter(isSelected ? null : item.id)}
                className={`p-5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#F3F3EE]'
                    : 'hover:bg-[#F0F0EA]'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Skill Identity & Category */}
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white tracking-tight">
                        {item.skill}
                      </span>
                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#ECECE5] text-emerald-400 border border-emerald-900/40">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#737373] mt-1 font-mono">
                      {item.industryBenchmark}
                    </p>
                  </div>

                  {/* Visual Comparison: CURRENT vs REQUIRED */}
                  <div className="md:col-span-5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono font-medium">
                      <span className="text-[#525252]">
                        Current:{' '}
                        <strong className="text-white font-bold">{item.current}%</strong>
                      </span>
                      <span className="text-[#737373]">
                        Required:{' '}
                        <strong className="text-emerald-400 font-bold">{item.required}%</strong>
                      </span>
                    </div>

                    {/* Precision Differential Gauge */}
                    <div className="h-3 w-full bg-[#ECECE5] rounded overflow-hidden relative border border-[#DEDED5]">
                      {/* Current Verified Bar */}
                      <div
                        className="h-full bg-emerald-600 transition-all duration-500 rounded-l"
                        style={{ width: `${item.current}%` }}
                      />
                      {/* Industry Benchmark Marker Line */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
                        style={{ left: `${item.required}%` }}
                        title={`Industry Target: ${item.required}%`}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#737373]">
                      <span>Verified via University Lab Exam</span>
                      <span className="text-amber-400/90 font-mono">Target Threshold</span>
                    </div>
                  </div>

                  {/* The Delta & Impact */}
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-950/50 border border-amber-500/40 text-amber-400 font-mono text-xs font-bold">
                        <span>GAP +{item.gap}</span>
                      </div>
                      <p className="text-[11px] text-[#737373] mt-1 text-right">
                        {item.impact}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 text-[#737373] transition-transform ${
                        isSelected ? 'rotate-90 text-emerald-400' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Remediation Drawer */}
                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-[#E2E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-[#FFFFFF]/60 p-3 rounded">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold block">
                        INSTITUTIONAL REMEDIATION
                      </span>
                      <p className="text-slate-200 mt-0.5">
                        Closing this {item.shortName} deficit by {item.gap} points fulfills the direct hiring threshold for{' '}
                        <strong className="text-white">TMR Group</strong> and{' '}
                        <strong className="text-white">Infosys Specialist</strong> drives.
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onLaunchAssessment(item.shortName);
                      }}
                      className="shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-3 py-1.5 rounded transition-colors text-xs"
                    >
                      Launch Diagnostic Exam
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: WHAT SHOULD I DO NEXT? (RECOMMENDED ACTIONS WITH "WHY")        */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#E2E2DA]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] font-semibold block">
              DIAGNOSTIC QUESTION 04
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              WHAT CAN I DO NEXT?
            </h2>
            <p className="text-xs sm:text-sm text-[#525252] mt-0.5">
              Three prioritized interventions generated directly from your competency gaps to maximize immediate employability.
            </p>
          </div>

          <button
            onClick={() => onNavigate('learning')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 shrink-0"
          >
            <span>View All Curated Actions</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Action Rows with Large Editorial Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendedActions.map((action) => (
            <div
              key={action.id}
              className="p-6 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] flex flex-col justify-between space-y-6 hover:border-[#D6D6CC] transition-colors"
            >
              <div className="space-y-4">
                {/* Large Editorial Number */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-[#737373]/40">
                    {action.number}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#ECECE5] text-emerald-400 border border-emerald-900/40">
                    {action.timeEstimate}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white leading-snug">
                  {action.title}
                </h3>

                {/* The Crucial "WHY" section */}
                <div className="p-3 rounded bg-[#FFFFFF] border border-[#E2E2DA] text-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-semibold block">
                    WHY THIS IS RECOMMENDED:
                  </span>
                  <p className="text-[#525252] leading-relaxed">
                    {action.why}
                  </p>
                </div>
              </div>

              {/* Action Button & Impact */}
              <div className="space-y-3 pt-2 border-t border-[#E2E2DA]">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{action.impactText}</span>
                </div>

                <button
                  onClick={action.onAction}
                  className="w-full bg-[#ECECE5] hover:bg-emerald-600 hover:text-white text-emerald-300 border border-emerald-800/60 font-semibold text-xs py-2.5 px-4 rounded transition-colors flex items-center justify-center gap-2"
                >
                  <span>{action.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: IMMEDIATE MATCHED OPPORTUNITY BANNER                            */}
      {/* ========================================================================= */}
      <section className="p-6 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-semibold">
              91% VERIFIED MATCH
            </span>
            <span className="text-xs text-[#737373] font-mono">TMR Group • Bengaluru</span>
          </div>
          <h3 className="text-lg font-bold text-white">
            Backend Developer Intern — Core Systems
          </h3>
          <p className="text-xs text-[#525252] leading-relaxed">
            Strong match because your verified <strong className="text-white">Java, SQL</strong> and{' '}
            <strong className="text-white">Git</strong> skills meet the role requirements. Improve Spring Boot to unlock 100% eligibility.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('opportunities')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-5 py-2.5 rounded transition-colors"
          >
            Review & Apply →
          </button>
        </div>
      </section>
    </div>
  );
};
