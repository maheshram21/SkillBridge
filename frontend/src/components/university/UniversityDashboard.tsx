import React, { useState } from 'react';
import { UniversityStats } from '../../types';
import {
  School,
  TrendingUp,
  AlertTriangle,
  Zap,
  Users,
  Briefcase,
  BarChart3,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowUpRight,
  BookOpen,
} from 'lucide-react';
import { MetricCard } from '../common/MetricCard';

interface UniversityDashboardProps {
  stats: UniversityStats;
}

export const UniversityDashboard: React.FC<UniversityDashboardProps> = ({ stats }) => {
  const [isProgramLaunched, setIsProgramLaunched] = useState<boolean>(false);

  const handleLaunchProgram = () => {
    setIsProgramLaunched(true);
  };

  return (
    <div className="space-y-6">
      {/* University Console Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Dean of Academic Affairs & Training & Placement Cell
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {stats.universityName} • Skill & Placement Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time skill telemetry across {stats.totalStudents.toLocaleString()} undergraduates • Placement readiness tracking at {stats.placementReadyPercentage}%
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5">
            <School className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
            NIRF Ranking Band: Top 15
          </span>
        </div>
      </div>

      {/* University Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Undergraduates"
          value={stats.totalStudents.toLocaleString()}
          subtitle="88.4% actively mapped on Skill DNA"
          icon={Users}
          iconColor="text-emerald-900"
          badge="88% Assessed"
        />
        <MetricCard
          title="Placement Ready"
          value={`${stats.placementReadyPercentage}%`}
          subtitle="Meets Tier-1 recruiter matrix"
          trend={{ value: '+7.4%', positive: true }}
          icon={TrendingUp}
          iconColor="text-emerald-600"
          badge="High"
        />
        <MetricCard
          title="Requires Upskilling"
          value={stats.needingUpskillingCount}
          subtitle="Candidates with critical gaps in Systems/Cloud"
          icon={AlertTriangle}
          iconColor="text-amber-600"
          badge="Priority Focus"
        />
        <MetricCard
          title="Active Internships"
          value={stats.activeInternships}
          subtitle="Average stipend: ₹38,500 / month"
          trend={{ value: '+12%', positive: true }}
          icon={Briefcase}
          iconColor="text-emerald-900"
        />
      </div>

      {/* Recommended Curriculum Intervention */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                Departmental Intervention
              </span>
              <span className="text-xs text-slate-500">
                Actionable Academic Council Recommendation
              </span>
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Launch 4-Week "Distributed Systems & Cloud Architecture" Lab Module
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Target Audience: <strong className="text-slate-900 dark:text-white">320 pre-final year students</strong> currently scoring below benchmark in distributed computing. Industry demand for distributed systems engineers grew by <strong className="text-emerald-600">+42%</strong> this placement season.
            </p>
          </div>

          <div className="shrink-0">
            {isProgramLaunched ? (
              <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Curriculum Module Deployed! 320 Students Notified
              </div>
            ) : (
              <button
                id="launch-curriculum-program-btn"
                onClick={handleLaunchProgram}
                className="rounded-md bg-emerald-900 hover:bg-emerald-950 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Zap className="h-4 w-4" />
                Deploy Training Module
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Common Skill Gaps & Industry Demand Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Common Skill Gaps in Student Cohorts */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Batch Skill Deficit Analysis
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Percentage of students lacking verified industry benchmarks
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">2026 Batch</span>
          </div>

          <div className="space-y-4">
            {stats.commonSkillGaps.map((gap, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between text-xs mb-1 font-medium">
                  <span className="text-slate-800 dark:text-slate-200">{gap.skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">{gap.studentsAffected} students</span>
                    <span className="font-mono font-bold text-rose-700 dark:text-rose-400">
                      {gap.percentage}% Deficit
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-rose-600 rounded transition-all duration-700"
                    style={{ width: `${gap.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Industry Skill Demand Intelligence */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
                Industry Requisition Growth Index
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Quarterly hiring requisition shifts scraped across 150+ campus partner employers
              </p>
            </div>
            <span className="rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 text-[10px] font-mono">
              AY 2025-26
            </span>
          </div>

          <div className="space-y-3">
            {stats.industryDemandGrowth.map((ind, idx) => (
              <div
                key={idx}
                className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {ind.skill}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Domain: {ind.domain}
                  </p>
                </div>

                <div className="text-right">
                  <span className="flex items-center justify-end gap-1 text-xs font-bold font-mono text-emerald-700 dark:text-emerald-400">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {ind.growthRate}
                  </span>
                  <span className="text-[10px] text-slate-400">YoY Requisitions</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Placement Analytics & Top Recruiters */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Campus Recruiter Partnerships & Placement Records
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Official T&P recruitment statistics for the current graduating class
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500">Highest Package: <strong className="text-slate-900 dark:text-white font-mono">₹54.0 LPA</strong></span>
            <span className="text-slate-500">Average: <strong className="text-emerald-900 dark:text-emerald-400 font-mono">₹18.5 LPA</strong></span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {stats.topRecruiters.map((rec, idx) => (
            <div
              key={idx}
              className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-center"
            >
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {rec.name}
              </p>
              <p className="text-xs font-mono font-bold text-emerald-900 dark:text-emerald-400 mt-1">
                {rec.hires} Placed
              </p>
              <p className="text-[10px] text-slate-400">Avg: {rec.avgPackage}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
