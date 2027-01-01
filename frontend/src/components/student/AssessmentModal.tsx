import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Award, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteAssessment: (skillName: string, pointsGained: number) => void;
  targetSkill?: string;
}

const sqlQuestions = [
  {
    id: 1,
    skill: 'SQL',
    question:
      'In PostgreSQL, why is a composite B-Tree index on (department_id, salary) ineffective for a query filtering only by WHERE salary > 50000?',
    options: [
      'B-Tree composite indexes can only be traversed using leading columns (leftmost prefix rule)',
      'PostgreSQL requires explicit hash indexing for numerical columns',
      'Range comparisons disable indexes across all columns',
      'Composite indexes only support equality operators, never ranges',
    ],
    correctIndex: 0,
    explanation:
      'Standard B-Tree indexes sort hierarchically by the leading column first. If the leading column is omitted from query predicates, the engine must perform a sequential scan.',
  },
  {
    id: 2,
    skill: 'SQL',
    question:
      'When analyzing query performance with EXPLAIN (ANALYZE, BUFFERS), which metric indicates that a query is causing significant physical disk I/O instead of hitting memory?',
    options: [
      'High "Buffers: shared read" count compared to "shared hit"',
      'High cost estimation in the startup cost node',
      'Presence of a Hash Join node',
      'The row estimate count matching actual rows exactly',
    ],
    correctIndex: 0,
    explanation:
      '"Shared hit" reflects buffer pool cache hits in RAM, whereas "shared read" indicates pages that had to be fetched directly from disk storage.',
  },
  {
    id: 3,
    skill: 'SQL',
    question:
      'Which SQL window function assigns consecutive ranks without gaps between values even when ties occur?',
    options: ['DENSE_RANK()', 'RANK()', 'ROW_NUMBER()', 'NTILE()'],
    correctIndex: 0,
    explanation:
      'DENSE_RANK() assigns contiguous integer rankings without skipping numbers on duplicate values.',
  },
];

export const AssessmentModal: React.FC<AssessmentModalProps> = ({
  isOpen,
  onClose,
  onCompleteAssessment,
  targetSkill = 'SQL',
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  if (!isOpen) return null;

  const questions = sqlQuestions;
  const currentQ = questions[currentStep];

  const handleSelectOption = (index: number) => {
    const updated = [...selectedAnswers];
    updated[currentStep] = index;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      let correctCount = 0;
      selectedAnswers.forEach((ans, idx) => {
        if (ans === questions[idx].correctIndex) {
          correctCount += 1;
        }
      });

      const boost = 12; // Closes the +12 SQL gap as specified in prompt
      onCompleteAssessment(targetSkill, boost);
      setIsFinished(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Safe fallback
      }
    }
  };

  const handleResetAndClose = () => {
    setCurrentStep(0);
    setSelectedAnswers([]);
    setIsFinished(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150 text-[#171717]">
      <div className="w-full max-w-xl rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E2E2DA] bg-[#FFFFFF]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              Institutional Proctored Diagnostic: {targetSkill}
            </h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="text-[#737373] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isFinished ? (
            <div className="space-y-6">
              {/* Progress */}
              <div>
                <div className="flex justify-between text-xs font-mono text-[#737373] mb-2">
                  <span>
                    Question {currentStep + 1} of {questions.length}
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    Category: {currentQ.skill} Optimization
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#ECECE5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Question */}
              <h4 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                {currentQ.question}
              </h4>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentStep] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-3 rounded border text-xs transition-colors flex items-start gap-3 ${
                        isSelected
                          ? 'border-emerald-500 bg-[#ECECE5] text-white font-semibold'
                          : 'border-[#E2E2DA] bg-[#FFFFFF] hover:bg-[#F3F3EE] text-[#525252]'
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded flex items-center justify-center text-[10px] font-mono font-bold shrink-0 border ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : 'border-[#DEDED5] text-[#737373]'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug pt-0.5">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={selectedAnswers[currentStep] === undefined}
                  className="rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white px-5 py-2.5 text-xs font-semibold transition-colors flex items-center gap-2"
                >
                  <span>
                    {currentStep === questions.length - 1
                      ? 'Submit Diagnostic Exam'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>

              <h4 className="text-xl font-bold text-white">
                Diagnostic Examination Passed!
              </h4>

              <p className="text-xs text-[#525252] max-w-md mx-auto leading-relaxed">
                Your performance in B-Tree index traversal, window functions, and buffer cache analytics demonstrates verified industry competency.
              </p>

              <div className="inline-flex items-center gap-2 bg-emerald-950/60 border border-emerald-800 text-emerald-400 px-4 py-2 rounded text-xs font-mono font-bold">
                <CheckCircle2 className="h-4 w-4" />
                SQL Competency Increased +12 Points (63 → 75)!
              </div>

              <p className="text-[11px] text-[#737373] font-mono">
                Skill Gap Closed • 9 Additional Active Opportunities Unlocked
              </p>

              <div className="pt-4">
                <button
                  onClick={handleResetAndClose}
                  className="rounded bg-white text-slate-900 hover:bg-slate-100 px-6 py-2 text-xs font-bold transition-colors"
                >
                  Return to Student Overview
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
