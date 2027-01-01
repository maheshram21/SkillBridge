import React, { useState } from 'react';
import { TargetRoleRequirement, StudentProfile } from '../../types';
import {
  Target,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ClipboardList,
  Building2,
  TrendingUp,
} from 'lucide-react';
import { targetRolesList } from '../../data/mockData';

interface SkillGapAnalyzerProps {
  student: StudentProfile;
  roles?: TargetRoleRequirement[];
  onNavigateToRoadmap: (roleName: string) => void;
  onLaunchAssessment: () => void;
}

export const SkillGapAnalyzer: React.FC<SkillGapAnalyzerProps> = ({
  student,
  roles = targetRolesList,
  onNavigateToRoadmap,
  onLaunchAssessment,
}) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    roles.find((r) => r.roleName === student.targetRole)?.id || roles[0].id
  );

  const selectedRole = roles.find((r) => r.id === selectedRoleId) || roles[0];

  // Calculate gaps dynamically based on student skills
  const gapsData = selectedRole.requiredSkills.map((req) => {
    const studentSkill = student.skills.find(
      (s) => s.name.toLowerCase() === req.skillName.toLowerCase()
    );
    const currentProficiency = studentSkill ? studentSkill.proficiency : 60;
    const gap = Math.max(0, req.requiredProficiency - currentProficiency);

    return {
      skillName: req.skillName,
      current: currentProficiency,
      required: req.requiredProficiency,
      gap,
      priority: req.priority,
      recommendedAction: req.recommendedAction,
      isMet: currentProficiency >= req.requiredProficiency,
    };
  });

  const totalRequired = gapsData.reduce((acc, curr) => acc + curr.required, 0);
  const totalAttained = gapsData.reduce((acc, curr) => acc + Math.min(curr.current, curr.required), 0);
  const currentReadiness = Math.round((totalAttained / totalRequired) * 100);
  const criticalGapsCount = gapsData.filter((g) => g.gap > 10).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Academic & Placement Cell
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skill Gap Analysis
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare student competencies against hiring benchmarks from recruiting partners
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onLaunchAssessment}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-3 py-2 text-xs font-semibold shadow-xs transition-colors"
          >
            <ClipboardList className="h-4 w-4 text-emerald-800 dark:text-emerald-400" />
            Take Diagnostic Assessment
          </button>
          <button
            id="gap-roadmap-cta-btn"
            onClick={() => onNavigateToRoadmap(selectedRole.roleName)}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-colors"
          >
            <BookOpen className="h-4 w-4 text-emerald-200" />
            View Learning Plan
          </button>
        </div>
      </div>

      {/* Target Role Selector Chips */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
          Select Target Role to Analyze
        </label>
        <div className="flex flex-wrap gap-2">
          {roles.map((role) => {
            const isSelected = role.id === selectedRoleId;
            return (
              <button
                key={role.id}
                id={`select-role-${role.id}`}
                onClick={() => setSelectedRoleId(role.id)}
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-emerald-900 text-white font-semibold shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <span>{role.roleName}</span>
                {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-200" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
            Role Match Percentage
          </span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {currentReadiness}%
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Benchmark for {selectedRole.roleName}
          </p>
          <div className="mt-3 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${currentReadiness}%` }} />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
            Critical Skill Gaps
          </span>
          <div className="text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1">
            {criticalGapsCount} Skills
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Gap greater than 10% from target
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Immediate training recommended
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
            Market Benchmark & Demand
          </span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {selectedRole.demandIndex}/100
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Avg Package: {selectedRole.averagePackage}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Building2 className="h-3.5 w-3.5" />
            Hiring actively at campus placements
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Curriculum Comparison Matrix ({selectedRole.roleName})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current proficiency vs required industry standard for campus placement qualification
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            {gapsData.filter((g) => g.gap > 0).length} Skills requiring intervention
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Skill</th>
                <th className="py-3 px-4">Current</th>
                <th className="py-3 px-4">Required</th>
                <th className="py-3 px-4">Gap</th>
                <th className="py-3 px-4">Status / Priority</th>
                <th className="py-3 px-4">Recommended Academic Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {gapsData.map((item, index) => {
                return (
                  <tr
                    key={index}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      {item.skillName}
                    </td>

                    <td className="py-3 px-4 font-mono font-medium text-slate-800 dark:text-slate-200">
                      {item.current}%
                    </td>

                    <td className="py-3 px-4 font-mono font-medium text-slate-600 dark:text-slate-400">
                      {item.required}%
                    </td>

                    <td className="py-3 px-4 font-mono font-semibold">
                      {item.gap > 0 ? (
                        <span className="text-amber-700 dark:text-amber-400">
                          {item.gap}%
                        </span>
                      ) : (
                        <span className="text-emerald-700 dark:text-emerald-400">
                          0%
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      {item.gap === 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Target Met
                        </span>
                      ) : item.gap > 10 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                          <AlertTriangle className="h-3 w-3" />
                          High Priority
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          Medium Priority
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                      {item.recommendedAction}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suggested Academic Intervention Plan */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
          Recommended Action Items
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Based on the diagnostic matrix, the training cell recommends completing the following before placement season:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
            <span className="font-semibold text-slate-900 dark:text-white block mb-1">
              1. SQL Query Optimization
            </span>
            <p className="text-slate-600 dark:text-slate-400">
              Complete module on Joins, subqueries, and execution indexing. (Gap: 17%)
            </p>
          </div>

          <div className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
            <span className="font-semibold text-slate-900 dark:text-white block mb-1">
              2. Data Structures Practice
            </span>
            <p className="text-slate-600 dark:text-slate-400">
              Focus on Tree traversals, Graph BFS/DFS, and dynamic programming problems. (Gap: 15%)
            </p>
          </div>

          <div className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
            <span className="font-semibold text-slate-900 dark:text-white block mb-1">
              3. Java Concurrency Lab
            </span>
            <p className="text-slate-600 dark:text-slate-400">
              Implement multithreading and collection framework patterns. (Gap: 8%)
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={() => onNavigateToRoadmap(selectedRole.roleName)}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white px-4 py-2 text-xs font-semibold transition-colors"
          >
            Start Personalized Learning Plan
            <ArrowRight className="h-3.5 w-3.5 text-emerald-200" />
          </button>
        </div>
      </div>
    </div>
  );
};
