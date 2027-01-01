import React, { useState } from 'react';
import {
  Sparkles,
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Play,
  Layers,
  Award,
} from 'lucide-react';
import { UserRole } from '../../types';

interface DemoWalkthroughModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStepAction: (role: UserRole, view: string) => void;
}

interface DemoStep {
  number: number;
  title: string;
  role: UserRole;
  view: string;
  pitchNote: string;
  actionLabel: string;
}

const demoSteps: DemoStep[] = [
  {
    number: 1,
    title: 'Student Profile & Overview',
    role: 'student',
    view: 'dashboard',
    pitchNote: 'Begin by showing Student User (NITK pre-final student) with continuous multidimensional mapping instead of a static resume.',
    actionLabel: 'Open Student Overview',
  },
  {
    number: 2,
    title: 'Skill DNA Matrix',
    role: 'student',
    view: 'skill-dna',
    pitchNote: 'Point out the 10-skill spider radar chart showing Python (90%), ML (45%), Deep Learning (25%), and Cloud (32%).',
    actionLabel: 'View Skill DNA',
  },
  {
    number: 3,
    title: 'Skill Gap Analyzer',
    role: 'student',
    view: 'skill-gap',
    pitchNote: 'Select "AI/ML Engineer" role. Show the differential comparison table and the AI diagnosis explaining exactly why there is a gap.',
    actionLabel: 'Analyze Skill Gap',
  },
  {
    number: 4,
    title: 'Personalized AI Learning Roadmap',
    role: 'student',
    view: 'learning-path',
    pitchNote: 'Show the 5-week curriculum generated specifically to close Aarav’s Deep Learning & Cloud gaps with hands-on projects.',
    actionLabel: 'Open Learning Roadmap',
  },
  {
    number: 5,
    title: 'Complete Module & Boost Skill DNA',
    role: 'student',
    view: 'learning-path',
    pitchNote: 'Click "Mark Week Complete" on Week 2 or Week 3 to showcase real-time continuous Skill DNA score re-indexing.',
    actionLabel: 'Complete Module',
  },
  {
    number: 6,
    title: 'AI Internship Matcher (91% Match)',
    role: 'student',
    view: 'internships',
    pitchNote: 'Show the 91% Match banner for NexGen AI Labs. Highlight the "Why you match" explanation and skill checkmarks (✓, ⚠, ✗).',
    actionLabel: 'Inspect 91% Match',
  },
  {
    number: 7,
    title: 'Placement Simulator (78% Readiness)',
    role: 'student',
    view: 'placement-simulator',
    pitchNote: 'Display the 78% readiness gauge with 5-dimension hiring committee breakdown, weak spots, and recommendations.',
    actionLabel: 'View Placement Simulator',
  },
  {
    number: 8,
    title: 'Live AI Mock Interview',
    role: 'student',
    view: 'placement-simulator',
    pitchNote: 'Click "Start AI Mock Interview" to demonstrate interactive Gemini-powered interview questioning and instant STAR scorecard.',
    actionLabel: 'Test Mock Interview',
  },
  {
    number: 9,
    title: 'Interactive AI Skill Graph',
    role: 'student',
    view: 'skill-graph',
    pitchNote: 'Show the graph network demonstrating causal pathways: Student → Skills → Projects → Certifications → Role → Company.',
    actionLabel: 'Explore Skill Graph',
  },
  {
    number: 10,
    title: 'Digital Portfolio & Document Vault',
    role: 'student',
    view: 'portfolio',
    pitchNote: 'Show verified student portfolio with one-click AI summary generator and DigiLocker-compliant verified credentials.',
    actionLabel: 'View Portfolio',
  },
  {
    number: 11,
    title: 'Industry / Recruiter Console',
    role: 'industry',
    view: 'dashboard',
    pitchNote: 'Switch to NexGen AI Labs recruiter view. Show AI-ranked candidates (Student User #1 with 94% alignment) and role matrix creator.',
    actionLabel: 'Switch to Industry Recruiter',
  },
  {
    number: 12,
    title: 'University Dean / Admin Console',
    role: 'university',
    view: 'dashboard',
    pitchNote: 'Switch to NITK university dashboard. Show cohort skill gaps (Cloud 58%), industry demand (GenAI ↑42%), and launch training program with 1 click.',
    actionLabel: 'Switch to University Console',
  },
];

export const DemoWalkthroughModal: React.FC<DemoWalkthroughModalProps> = ({
  isOpen,
  onClose,
  onStepAction,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  if (!isOpen) return null;

  const currentStep = demoSteps[currentStepIndex];

  const handleGoToStep = (index: number) => {
    setCurrentStepIndex(index);
    const step = demoSteps[index];
    onStepAction(step.role, step.view);
  };

  const handleNext = () => {
    if (currentStepIndex < demoSteps.length - 1) {
      handleGoToStep(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      handleGoToStep(currentStepIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300 border border-indigo-400/30">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold">
                  Three-minute platform walkthrough
                </h3>
                <span className="rounded bg-indigo-500/30 text-[10px] font-mono px-2 py-0.5 text-indigo-200 border border-indigo-400/20">
                  SkillBridge
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Judges & Evaluators Interactive Walkthrough (12 Guided Milestones)
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Current Step Spotlight Card */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-indigo-50/50 dark:bg-indigo-950/20">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Step {currentStep.number} of 12 • Role: {currentStep.role.toUpperCase()}
            </span>
            <span className="text-slate-400">View: {currentStep.view}</span>
          </div>

          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
            {currentStep.title}
          </h4>

          <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 bg-white dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 leading-relaxed">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              Evaluator Talking Point:
            </span>{' '}
            {currentStep.pitchNote}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => onStepAction(currentStep.role, currentStep.view)}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Play className="h-3.5 w-3.5" />
              {currentStep.actionLabel}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              <button
                onClick={handleNext}
                disabled={currentStepIndex === demoSteps.length - 1}
                className="p-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 disabled:opacity-40 text-xs font-semibold flex items-center gap-1"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 12-Step Clickable List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-1.5 text-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
            Click any step to jump instantly:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {demoSteps.map((step, idx) => {
              const isActive = currentStepIndex === idx;

              return (
                <button
                  key={step.number}
                  onClick={() => handleGoToStep(idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 ${
                    isActive
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-sm'
                      : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] shrink-0 ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {step.number}
                  </span>

                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 dark:text-white truncate">
                      {step.title}
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">
                      {step.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>SkillBridge walkthrough</span>
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-200 dark:bg-slate-700 px-3 py-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-300"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};


