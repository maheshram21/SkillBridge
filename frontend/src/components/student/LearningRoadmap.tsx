import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Code,
  FileCheck2,
  Lock,
  PlayCircle,
  Award,
  ChevronRight,
  ExternalLink,
  Check,
  Calendar,
  Layers,
} from 'lucide-react';
import { practicalModules } from '../../data/mockData';

interface LearningRoadmapViewProps {
  roadmap?: any;
  onUpdateModuleStatus?: (weekNumber: number, status: 'completed' | 'in-progress' | 'locked') => void;
  onSkillBoost?: (skillName: string, amount: number) => void;
}

export const LearningRoadmapView: React.FC<LearningRoadmapViewProps> = ({
  onSkillBoost,
}) => {
  const [modules, setModules] = useState(practicalModules);
  const [selectedModuleId, setSelectedModuleId] = useState<string>(practicalModules[0].id);

  const selectedModule = modules.find((m) => m.id === selectedModuleId) || modules[0];

  const handleToggleTopic = (modId: string, topicIdx: number) => {
    setModules((prev) =>
      prev.map((m) => {
        if (m.id === modId) {
          const newTopics = [...m.topics];
          newTopics[topicIdx].completed = !newTopics[topicIdx].completed;
          const completedTopicsCount = newTopics.filter((t) => t.completed).length;
          const newPercentage = Math.round((completedTopicsCount / newTopics.length) * 100);
          return {
            ...m,
            topics: newTopics,
            progressPercentage: newPercentage,
            status: newPercentage === 100 ? ('completed' as const) : ('in-progress' as const),
          };
        }
        return m;
      })
    );
  };

  const handleMarkModuleComplete = (modId: string) => {
    setModules((prev) =>
      prev.map((m) => {
        if (m.id === modId) {
          const allCompletedTopics = m.topics.map((t) => ({ ...t, completed: true }));
          return {
            ...m,
            progressPercentage: 100,
            status: 'completed' as const,
            topics: allCompletedTopics,
          };
        }
        return m;
      })
    );

    if (onSkillBoost) {
      onSkillBoost(selectedModule.title.split(' ')[0], 15);
    }
  };

  const overallCompletedCount = modules.filter((m) => m.status === 'completed').length;
  const overallAverageProgress = Math.round(
    modules.reduce((acc, curr) => acc + curr.progressPercentage, 0) / modules.length
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Department of Training & Skill Development
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Academic Learning Plan & Training Modules
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Structured skill bridging curriculum assigned by the department to fulfill placement eligibility
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-right">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase block">
              Curriculum Progress
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {overallCompletedCount} of {modules.length} Modules Finished
            </span>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div className="text-center">
            <span className="text-base font-bold text-emerald-900 dark:text-emerald-400">
              {overallAverageProgress}%
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">
              Overall
            </span>
          </div>
        </div>
      </div>

      {/* Module Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map((mod) => {
          const isSelected = mod.id === selectedModuleId;
          const isComplete = mod.status === 'completed';

          return (
            <button
              key={mod.id}
              onClick={() => setSelectedModuleId(mod.id)}
              className={`p-4 rounded-lg border text-left transition-colors relative flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/30 shadow-xs ring-1 ring-emerald-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Module {mod.moduleNumber}
                  </span>
                  {isComplete ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                      <CheckCircle2 className="h-4 w-4" />
                      Complete
                    </span>
                  ) : (
                    <span className="text-xs font-mono font-bold text-emerald-900 dark:text-emerald-400">
                      {mod.progressPercentage}%
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-1">
                  {mod.title}
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                  Est. {mod.estimatedDays} Days • {mod.topics.length} Key Topics
                </span>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isComplete ? 'bg-emerald-600' : 'bg-emerald-900'
                    }`}
                    style={{ width: `${mod.progressPercentage}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Module Detail */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200">
                Module {selectedModule.moduleNumber} of {modules.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Estimated Completion: {selectedModule.estimatedDays} Days
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedModule.title} ({selectedModule.progressPercentage}% Completed)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Course Code: CS-{selectedModule.moduleNumber}04 • Coordinated by Department Faculty
            </p>
          </div>

          <div className="flex items-center gap-2">
            {selectedModule.status === 'completed' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Module Verified & Completed
              </span>
            ) : (
              <button
                onClick={() => handleMarkModuleComplete(selectedModule.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Check className="h-4 w-4 text-emerald-200" />
                Mark Module Complete (+Skill DNA)
              </button>
            )}
          </div>
        </div>

        {/* Topics Checklist Table */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
            Syllabus Topics & Learning Objectives
          </h3>

          <div className="rounded-md border border-slate-200 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="py-2.5 px-4 w-12 text-center">Status</th>
                  <th className="py-2.5 px-4">Topic Name</th>
                  <th className="py-2.5 px-4">Lab / Practice Exercise</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedModule.topics.map((topic, idx) => {
                  return (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={topic.completed}
                          onChange={() => handleToggleTopic(selectedModule.id, idx)}
                          className="h-4 w-4 rounded border-slate-300 text-emerald-900 focus:ring-emerald-900 cursor-pointer"
                        />
                      </td>

                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                        <span className={topic.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}>
                          {topic.name}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                        Lab practical assignment verified by department faculty
                      </td>

                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleToggleTopic(selectedModule.id, idx)}
                          className="text-xs text-emerald-900 dark:text-emerald-400 hover:underline font-medium"
                        >
                          {topic.completed ? 'Mark Incomplete' : 'Complete Topic'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assigned Faculty & Submission Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
              Laboratory Project Requirements
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              To obtain official verified badge for this module, submit your GitHub repository link or lab report to your faculty mentor.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <Code className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              <span>Deliverable: Code implementation with unit tests & README</span>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
              Department Mentor Review
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              Faculty Mentor: <strong className="text-slate-900 dark:text-white">Dr. K. Ramanathan</strong> (Head of Technical Training)
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              <FileCheck2 className="h-4 w-4 text-emerald-600" />
              <span>Continuous Assessment (CA) weightage: 20 marks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

