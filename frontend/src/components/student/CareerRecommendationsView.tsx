import React, { useState } from 'react';
import {
  Compass,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  Briefcase,
  Layers,
  Sparkles,
} from 'lucide-react';
import { targetRolesList } from '../../data/mockData';

interface CareerRecommendationsViewProps {
  onSelectRoleForGap?: (roleName: string) => void;
  onNavigateToRoadmap?: (roleName: string) => void;
}

export const CareerRecommendationsView: React.FC<CareerRecommendationsViewProps> = ({
  onSelectRoleForGap,
  onNavigateToRoadmap,
}) => {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState<number>(0);

  const roles = [
    {
      id: 'role-1',
      title: 'Software Developer',
      matchPercentage: 84,
      demandLevel: 'Very High',
      averagePackage: '₹8.5 - 14.0 LPA',
      whyRecommended:
        'Strong foundational score in Core Java (72%) and Object-Oriented Design, coupled with verified Git collaborative version control workflow. Minor gap in SQL query optimization and algorithmic tree traversals.',
      requiredSkills: ['Java', 'Data Structures & Algorithms', 'SQL', 'Git & Version Control', 'OOP Principles'],
      currentSkills: ['Java (72%)', 'Git & GitHub (70%)', 'OOP Principles (85%)', 'HTML/CSS/JS (80%)'],
      skillsToImprove: ['SQL (58% -> 75%)', 'Data Structures (65% -> 80%)', 'Spring Boot (50% -> 70%)'],
      hiringCompanies: ['TCS Digital', 'Infosys', 'Cognizant', 'TMR Group', 'Zoho'],
    },
    {
      id: 'role-2',
      title: 'Backend Developer',
      matchPercentage: 81,
      demandLevel: 'High',
      averagePackage: '₹9.0 - 16.0 LPA',
      whyRecommended:
        'High aptitude in server architectures and API design. Demonstrates solid competency in REST endpoints and concurrency models. Requires reinforcement in database indexing and schema normalization.',
      requiredSkills: ['Java / Python', 'REST API Architecture', 'SQL & Database Design', 'Docker & Containerization', 'Caching / Redis'],
      currentSkills: ['Java (72%)', 'REST APIs (68%)', 'Linux Basics (75%)', 'Git (70%)'],
      skillsToImprove: ['SQL Queries & Indexes (58% -> 80%)', 'Spring Boot Microservices (50% -> 75%)', 'Docker (40% -> 70%)'],
      hiringCompanies: ['TMR Group', 'Swiggy', 'PhonePe', 'Cisco', 'Amazon'],
    },
    {
      id: 'role-3',
      title: 'Data Analyst',
      matchPercentage: 76,
      demandLevel: 'High',
      averagePackage: '₹7.0 - 12.0 LPA',
      whyRecommended:
        'Demonstrates analytical thinking and quantitative problem solving. Proficient in basic Python and spreadsheets, but requires specialized upskilling in complex SQL aggregate analytics and visualization tools.',
      requiredSkills: ['SQL & Joins', 'Python / Pandas', 'Excel / PowerBI', 'Statistical Inference', 'Data Modeling'],
      currentSkills: ['Python Scripting (68%)', 'Problem Solving (70%)', 'Quantitative Aptitude (82%)'],
      skillsToImprove: ['Advanced SQL (58% -> 80%)', 'Power BI / Tableau (40% -> 75%)', 'Data Warehousing (35% -> 70%)'],
      hiringCompanies: ['Mu Sigma', 'Tiger Analytics', 'Deloitte', 'EY India', 'Accenture'],
    },
  ];

  const activeRole = roles[selectedRoleIndex];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Career Development Cell (CDC)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Career Pathway Recommendations
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Algorithmic career role mapping based on verified academic credentials, laboratory projects, and test scores
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 px-3 py-1.5 text-xs font-semibold">
            3 High-Match Career Pathways
          </span>
        </div>
      </div>

      {/* Role Selection Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {roles.map((r, idx) => {
          const isSelected = selectedRoleIndex === idx;

          return (
            <button
              key={r.id}
              onClick={() => setSelectedRoleIndex(idx)}
              className={`p-4 rounded-lg border text-left transition-colors flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/30 shadow-xs ring-1 ring-emerald-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                    Pathway #{idx + 1}
                  </span>
                  <span className="font-mono text-sm font-bold text-emerald-900 dark:text-emerald-400">
                    {r.matchPercentage}% Match
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {r.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Avg Package: {r.averagePackage}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
                <span>Demand: {r.demandLevel}</span>
                <span className="text-emerald-900 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
                  View Profile <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Card for Selected Role */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
        {/* Role Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                {activeRole.matchPercentage}% Skill Match
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Campus Placement Priority: {activeRole.demandLevel}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {activeRole.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Typical Campus Hiring Compensation: <strong className="text-slate-800 dark:text-slate-200">{activeRole.averagePackage}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onSelectRoleForGap && (
              <button
                onClick={() => onSelectRoleForGap(activeRole.title)}
                className="px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 text-xs font-semibold transition-colors"
              >
                Analyze Skill Gaps
              </button>
            )}
            {onNavigateToRoadmap && (
              <button
                onClick={() => onNavigateToRoadmap(activeRole.title)}
                className="px-3.5 py-2 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4 text-emerald-200" />
                View Learning Roadmap
              </button>
            )}
          </div>
        </div>

        {/* Why Recommended Section */}
        <div className="p-4 rounded-md bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Compass className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
            Why This Role is Recommended
          </h4>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeRole.whyRecommended}
          </p>
        </div>

        {/* 3 Columns: Required Skills, Current Skills, Skills to Improve */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Required Skills */}
          <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Role Requirements
            </h4>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {activeRole.requiredSkills.map((s, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Current Skills */}
          <div className="rounded-md border border-emerald-200 dark:border-emerald-800 p-4 bg-emerald-50/20 dark:bg-emerald-950/20">
            <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Verified Current Skills
            </h4>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {activeRole.currentSkills.map((s, idx) => (
                <li key={idx} className="flex items-center gap-2 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills to Improve */}
          <div className="rounded-md border border-amber-200 dark:border-amber-800 p-4 bg-amber-50/20 dark:bg-amber-950/20">
            <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-1">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Skills to Improve
            </h4>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {activeRole.skillsToImprove.map((s, idx) => (
                <li key={idx} className="flex items-center gap-2 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visiting Campus Recruiters for this Role */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Building2 className="h-4 w-4 text-slate-500" />
            <span className="font-semibold">Recent Campus Recruiters for {activeRole.title}:</span>
            <span>{activeRole.hiringCompanies.join(', ')}</span>
          </div>

          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            Placement Cell Registry 2025-26
          </span>
        </div>
      </div>
    </div>
  );
};
