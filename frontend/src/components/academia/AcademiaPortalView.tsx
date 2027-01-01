import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface AcademiaPortalViewProps {
  onNavigate?: (view: string) => void;
}

export const AcademiaPortalView: React.FC<AcademiaPortalViewProps> = () => {
  const [createdPrograms, setCreatedPrograms] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // INDUSTRY DEMAND vs STUDENT SUPPLY
  const demandVsSupply = [
    {
      id: 'cloud',
      skill: 'Cloud Computing & Infrastructure',
      demand: 68,
      studentReadiness: 31,
      deficit: 37,
      openJobsCount: 142,
      recommendation:
        'Cloud Computing is currently one of the largest skill gaps across active opportunities.',
      suggestedProgram: {
        title: 'Cloud Fundamentals & AWS Architecture',
        duration: '6 Weeks',
        targetCohort: '420 Students (B.Tech CSE & IT)',
        partner: 'Amazon Web Services Academy',
      },
    },
    {
      id: 'cyber',
      skill: 'Cybersecurity & Application Security',
      demand: 54,
      studentReadiness: 24,
      deficit: 30,
      openJobsCount: 88,
      recommendation:
        'Cybersecurity demand has surged by 42% across institutional recruitment partners, but curriculum covers only theoretical cryptography.',
      suggestedProgram: {
        title: 'Application Security & Vulnerability Auditing',
        duration: '4 Weeks',
        targetCohort: '260 Students',
        partner: 'Palo Alto Networks Academic Alliance',
      },
    },
    {
      id: 'data',
      skill: 'Data Analytics & Visualization',
      demand: 49,
      studentReadiness: 42,
      deficit: 7,
      openJobsCount: 96,
      recommendation:
        'Data analytics readiness is approaching industry parity. Minor practical gaps exist in SQL query profiling and dashboard storytelling.',
      suggestedProgram: {
        title: 'Advanced Analytics with PostgreSQL & PowerBI',
        duration: '3 Weeks',
        targetCohort: '310 Students',
        partner: 'Institutional Laboratory',
      },
    },
    {
      id: 'java-micro',
      skill: 'Enterprise Java & Spring Microservices',
      demand: 78,
      studentReadiness: 52,
      deficit: 26,
      openJobsCount: 210,
      recommendation:
        'Spring Boot represents the single highest campus hiring volume for upcoming Day-1 recruitment drives.',
      suggestedProgram: {
        title: 'Spring Boot 3.x Production Microservices Accelerator',
        duration: '5 Weeks',
        targetCohort: '480 Students',
        partner: 'TMR Group Co-Curated Track',
      },
    },
  ];

  const handleLaunchProgram = (programTitle: string) => {
    if (createdPrograms.includes(programTitle)) return;

    setCreatedPrograms((prev) => [...prev, programTitle]);

    setToastMessage(
      `Intervention Program "${programTitle}" successfully provisioned and mapped into student learning roadmaps.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16 text-slate-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-white border border-emerald-200 text-slate-800 px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              INSTITUTIONAL INTELLIGENCE
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              AICTE & NIRF ALIGNED DECISION SUPPORT
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Curriculum Alignment & Cohort Readiness Intelligence
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Real-time macroeconomic comparison bridging corporate employer
            demand with student competency supply across all academic
            departments.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-white border border-slate-200 p-3 rounded-lg text-right shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase block">
              TOTAL REGISTERED COHORT
            </span>

            <span className="text-base font-bold text-slate-900">
              3,840 Students
            </span>
          </div>

          <div className="bg-white border border-slate-200 p-3 rounded-lg text-right shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase block">
              PLACEMENT READY
            </span>

            <span className="text-base font-bold text-emerald-600">
              71.4% Rate
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MAIN HEADLINE: INDUSTRY DEMAND vs STUDENT SUPPLY                          */}
      {/* ========================================================================= */}

      <section className="space-y-4">
        <div className="pb-2 border-b border-slate-200">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold block">
            MACROECONOMIC SKILL MAP
          </span>

          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            INDUSTRY DEMAND vs STUDENT SUPPLY
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Empirical divergence between recruiter hiring specifications and
            verified student competence.
          </p>
        </div>

        {/* Comparison Rows */}
        <div className="space-y-6">
          {demandVsSupply.map((item) => {
            const isCreated = createdPrograms.includes(
              item.suggestedProgram.title
            );

            return (
              <div
                key={item.id}
                className="p-6 rounded-lg bg-white border border-slate-200 space-y-5 hover:border-slate-300 transition-colors shadow-sm"
              >
                {/* Top Row: Skill & Numbers */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Skill */}
                  <div className="lg:col-span-5">
                    <h3 className="text-base font-bold text-slate-900">
                      {item.skill}
                    </h3>

                    <span className="text-xs font-mono text-slate-500 mt-0.5 block">
                      {item.openJobsCount} Active Job & Internship
                      Requisitions Open
                    </span>
                  </div>

                  {/* Visual Bar Comparison */}
                  <div className="lg:col-span-4 space-y-2 font-mono text-xs">
                    {/* Industry Demand */}
                    <div>
                      <div className="flex justify-between text-slate-600 mb-1">
                        <span>Corporate Demand:</span>

                        <strong className="text-emerald-600">
                          {item.demand}%
                        </strong>
                      </div>

                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${item.demand}%` }}
                        />
                      </div>
                    </div>

                    {/* Student Supply / Readiness */}
                    <div>
                      <div className="flex justify-between text-slate-600 mb-1">
                        <span>Cohort Readiness:</span>

                        <strong className="text-emerald-600">
                          {item.studentReadiness}%
                        </strong>
                      </div>

                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${item.studentReadiness}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Institutional Deficit */}
                  <div className="lg:col-span-3 text-left lg:text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">
                      COHORT DEFICIT
                    </span>

                    <span className="text-2xl font-mono font-black text-amber-600">
                      -{item.deficit}%
                    </span>

                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      Curriculum Intervention Required
                    </span>
                  </div>
                </div>

                {/* Institutional Recommendation */}
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1 max-w-2xl">
                    <span className="text-[10px] font-mono uppercase text-emerald-600 font-bold block">
                      INSTITUTIONAL RECOMMENDATION:
                    </span>

                    <p className="text-slate-600 font-medium leading-relaxed">
                      "{item.recommendation}"
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-600 pt-1">
                      <span>
                        Program:{' '}
                        <strong className="text-slate-900">
                          {item.suggestedProgram.title}
                        </strong>
                      </span>

                      <span className="text-slate-400">•</span>

                      <span>
                        Duration: {item.suggestedProgram.duration}
                      </span>

                      <span className="text-slate-400">•</span>

                      <span>
                        Target: {item.suggestedProgram.targetCohort}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 font-mono pt-1">
                      Industry / Academic Partner:{' '}
                      <span className="text-slate-700 font-semibold">
                        {item.suggestedProgram.partner}
                      </span>
                    </div>
                  </div>

                  {/* Program Action */}
                  <div className="shrink-0">
                    {isCreated ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold">
                        <CheckCircle2 className="h-4 w-4" />
                        Program Active in Curriculum
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          handleLaunchProgram(item.suggestedProgram.title)
                        }
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-md transition-colors shadow-sm"
                      >
                        Launch Training Program
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Department Breakdown Matrix */}
      <section className="p-6 rounded-lg bg-white border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
            DEPARTMENT-WISE READINESS BREAKDOWN
          </span>

          <span className="text-xs text-slate-500 font-mono">
            B.Tech Batch 2026–27
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              dept: 'Computer Science (CSE)',
              enrolled: 480,
              readyRate: 76,
              topGap: 'Spring Boot',
            },
            {
              dept: 'Information Tech (IT)',
              enrolled: 360,
              readyRate: 72,
              topGap: 'Cloud DevOps',
            },
            {
              dept: 'Electronics & Comm (ECE)',
              enrolled: 420,
              readyRate: 58,
              topGap: 'Data Structures',
            },
            {
              dept: 'AI & Data Science (AIDS)',
              enrolled: 240,
              readyRate: 81,
              topGap: 'System Design',
            },
          ].map((d) => (
            <div
              key={d.dept}
              className="p-4 rounded-lg bg-white border border-slate-200 space-y-2"
            >
              <span className="text-xs font-bold text-slate-900 block">
                {d.dept}
              </span>

              <div className="flex items-baseline justify-between font-mono">
                <span className="text-xl font-bold text-emerald-600">
                  {d.readyRate}%
                </span>

                <span className="text-[11px] text-slate-500">
                  {d.enrolled} Students
                </span>
              </div>

              <span className="text-[11px] text-slate-600 block font-mono">
                Top Gap:{' '}
                <strong className="text-amber-600">{d.topGap}</strong>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
