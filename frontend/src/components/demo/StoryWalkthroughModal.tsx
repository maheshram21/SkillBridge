import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { UserRole } from '../../types';

interface StoryWalkthroughModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStepTrigger: (
    role: UserRole,
    view: string,
    additionalAction?: () => void
  ) => void;
}

export const StoryWalkthroughModal: React.FC<StoryWalkthroughModalProps> = ({
  isOpen,
  onClose,
  onStepTrigger,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  if (!isOpen) return null;

  // The eight-stage platform walkthrough
  const storySteps = [
    {
      stepNumber: '01',
      title: 'Target Role & Competency Definition',
      stakeholder: 'Student Perspective' as const,
      role: 'student' as UserRole,
      view: 'overview',
      summary:
        'Mahesh Ram chooses "Software Engineer (Backend)". System immediately computes that he is 76% prepared, meeting 8 of 11 required competencies.',
      actionPrompt: 'Examine Student Home & Target Definition',
    },
    {
      stepNumber: '02',
      title: 'Skill Assessment & Diagnostic Testing',
      stakeholder: 'Student Perspective' as const,
      role: 'student' as UserRole,
      view: 'skills',
      summary:
        'Mahesh Ram reviews his verified Skill Matrix with empirical evidence (Java: 82 Ready, SQL: 63 Deficit, Spring Boot: 42 Deficit).',
      actionPrompt: 'Review Audited Skill Matrix',
    },
    {
      stepNumber: '03',
      title: 'Identifies Three Concrete Skill Gaps',
      stakeholder: 'Student Perspective' as const,
      role: 'student' as UserRole,
      view: 'gap',
      summary:
        'Visual comparison identifies exact deltas: SQL (+12 gap), REST APIs (+12 gap), Spring Boot (+23 gap) blocking Tier-1 placement.',
      actionPrompt: 'Analyze Competency Deltas',
    },
    {
      stepNumber: '04',
      title: 'Actionable Employability Interventions',
      stakeholder: 'Student Perspective' as const,
      role: 'student' as UserRole,
      view: 'learning',
      summary:
        'System recommends 3 prioritized actions with clear "WHY": "Completing this module could make you eligible for 9 additional active opportunities."',
      actionPrompt: 'View Recommended Interventions',
    },
    {
      stepNumber: '05',
      title: 'Matched Opportunities & Application',
      stakeholder: 'Student Perspective' as const,
      role: 'student' as UserRole,
      view: 'opportunities',
      summary:
        'Mahesh Ram sees the TMR Group Backend Internship with a 91% explainable match breakdown, and submits his application.',
      actionPrompt: 'Inspect Opportunity Feed & Apply',
    },
    {
      stepNumber: '06',
      title: 'Recruiter Candidate Ranking & Explainable Match',
      stakeholder: 'Industry Perspective' as const,
      role: 'industry' as UserRole,
      view: 'roles',
      summary:
        'TMR Group recruiter views Mahesh Ram ranked #1 (91% match). The explainable match table proves Java, SQL and Git competencies with audited evidence.',
      actionPrompt: 'Switch to Industry Recruiter Console',
    },
    {
      stepNumber: '07',
      title: 'Institutional Intelligence: Demand vs Supply',
      stakeholder: 'Academia Perspective' as const,
      role: 'university' as UserRole,
      view: 'overview',
      summary:
        'University Dean views aggregate analytics: Cloud Computing (Demand 68% vs Supply 31%) and Spring Boot deficits across B.Tech departments.',
      actionPrompt: 'View Institutional Demand Map',
    },
    {
      stepNumber: '08',
      title: 'Curriculum Intervention & Training Program',
      stakeholder: 'Academia Perspective' as const,
      role: 'university' as UserRole,
      view: 'overview',
      summary:
        'University launches targeted 6-week training program in partnership with industry to close the institutional gap for 420 students.',
      actionPrompt: 'Verify Curriculum Intervention',
    },
  ];

  const currentStep = storySteps[currentStepIndex];
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === storySteps.length - 1;

  const handleExecuteStep = (index: number) => {
    setCurrentStepIndex(index);

    const step = storySteps[index];
    onStepTrigger(step.role, step.view);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-6 shadow-2xl text-slate-900">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              
              {/* Evaluation badge */}
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                SKILLBRIDGE WALKTHROUGH
              </span>

              {/* Step counter */}
              <span className="text-xs text-slate-500 font-mono">
                Step {currentStepIndex + 1} of {storySteps.length}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 mt-2">
              Interactive 3-Minute Platform Demonstration
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              See how SkillBridge creates real impact across students,
              academia and industry.
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close evaluation story"
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Story Stepper */}
        <div className="grid grid-cols-8 gap-1.5 py-1">
          {storySteps.map((step, idx) => {
            const isPassed = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <button
                key={step.stepNumber}
                onClick={() => handleExecuteStep(idx)}
                aria-label={`Go to step ${idx + 1}: ${step.title}`}
                className={`h-2 rounded-full transition-all ${
                  isCurrent
                    ? 'bg-emerald-600 ring-2 ring-emerald-200'
                    : isPassed
                    ? 'bg-emerald-500'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
                title={`Step ${idx + 1}: ${step.title}`}
              />
            );
          })}
        </div>

        {/* Active Step Content */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4 shadow-sm">
          
          {/* Step number + stakeholder */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-3xl font-black font-mono text-slate-700">
              {currentStep.stepNumber}
            </span>

            <span className="text-xs font-mono font-semibold px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
              {currentStep.stakeholder}
            </span>
          </div>

          {/* Step title */}
          <h3 className="text-lg font-bold text-slate-900">
            {currentStep.title}
          </h3>

          {/* Step description */}
          <p className="text-sm text-slate-600 leading-relaxed">
            {currentStep.summary}
          </p>

          {/* Main action */}
          <div className="pt-2">
            <button
              onClick={() => {
                onStepTrigger(currentStep.role, currentStep.view);
                onClose();
              }}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-md transition-colors shadow-sm"
            >
              <span>{currentStep.actionPrompt}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-200 text-xs">
          
          {/* Previous */}
          <button
            disabled={isFirst}
            onClick={() => handleExecuteStep(currentStepIndex - 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:text-slate-300 disabled:bg-transparent disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous Stage</span>
          </button>

          {/* Platform walkthrough footer */}
          <span className="text-[11px] font-mono text-slate-500 text-center">
            SkillBridge walkthrough
          </span>

          {/* Next / Finish */}
          {isLast ? (
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-md transition-colors shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Conclude Evaluation Tour</span>
            </button>
          ) : (
            <button
              onClick={() => handleExecuteStep(currentStepIndex + 1)}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-md transition-colors shadow-sm"
            >
              <span>Next Stage</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

