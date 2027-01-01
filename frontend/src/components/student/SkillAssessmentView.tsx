import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Code,
  Database,
  Brain,
  MessageSquare,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  ChevronRight,
  Check,
  ShieldCheck,
  FileCheck2,
} from 'lucide-react';
import { assessmentCategoriesList } from '../../data/mockData';

interface QuestionItem {
  id: number;
  category: 'Programming' | 'Database' | 'Problem Solving' | 'Communication' | 'Domain Knowledge';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

const assessmentQuestions: QuestionItem[] = [
  {
    id: 1,
    category: 'Programming',
    topic: 'Java & Object-Oriented Principles',
    question: 'What is the output behavior of attempting to override a private or static method in a derived Java class?',
    codeSnippet: `class SuperClass {
    public static void printMessage() {
        System.out.println("Super");
    }
}
class SubClass extends SuperClass {
    public static void printMessage() {
        System.out.println("Sub");
    }
}`,
    options: [
      'Compile-time error because static methods cannot be defined with the same signature',
      'Method hiding occurs; invocation depends on reference type, not runtime object instance',
      'Runtime Polymorphism executes SubClass method regardless of reference type',
      'The code throws an IllegalOverrideException at runtime',
    ],
    correctIndex: 1,
    explanation: 'In Java, static methods cannot be overridden dynamically; they are hidden. The version called is determined at compile time by the reference type.',
  },
  {
    id: 2,
    category: 'Database',
    topic: 'SQL Query Execution & Indexing',
    question: 'Consider an indexed table "Students(id, department, cgpa)". Which query predicate prevents standard B-Tree index utilization on the "cgpa" column?',
    codeSnippet: `-- Which query causes a full table scan or index scan bypass?
SELECT id, department FROM Students WHERE FLOOR(cgpa) = 8;
SELECT id, department FROM Students WHERE cgpa >= 8.0 AND cgpa < 9.0;
SELECT id, department FROM Students WHERE department = 'CSE' AND cgpa > 8.5;`,
    options: [
      'WHERE FLOOR(cgpa) = 8, because wrapping indexed columns in functions disables direct B-tree range seek without functional indexes',
      'WHERE cgpa >= 8.0 AND cgpa < 9.0, because range queries never use indexes',
      'WHERE department = "CSE" AND cgpa > 8.5, because multiple columns cannot share predicates',
      'All of the above will use index seek equally',
    ],
    correctIndex: 0,
    explanation: 'Applying functions (like FLOOR, UPPER, etc.) to an indexed column prevents the optimizer from doing a direct B-tree binary seek unless a function-based index exists.',
  },
  {
    id: 3,
    category: 'Problem Solving',
    topic: 'Data Structures & Complexity',
    question: 'What is the tightest worst-case time complexity to detect a cycle in a directed graph with V vertices and E edges using Depth-First Search (DFS)?',
    options: [
      'O(V + E) using 3-color vertex states (White, Gray, Black) or recursion stack tracking',
      'O(V * E) using Floyd-Warshall reachability',
      'O(V^2) regardless of adjacency representation',
      'O(E log V) using Dijkstra heap traversal',
    ],
    correctIndex: 0,
    explanation: 'Using DFS with recursion call stack / visited state arrays (3-coloring), cycle detection visits each vertex and edge at most once, yielding O(V + E).',
  },
  {
    id: 4,
    category: 'Communication',
    topic: 'Professional Technical Writing & Escalation',
    question: 'During an ongoing production deployment incident, what is the standard protocol for cross-team technical communication?',
    options: [
      'Avoid notifying management until the root cause has been completely resolved and pushed to master',
      'Broadcast a concise incident status memo specifying current impact, severity level, ongoing mitigations, and ETA for next update',
      'Message individual engineers privately without logging on the incident management channel',
      'Post raw stack trace logs into customer-facing support forums immediately',
    ],
    correctIndex: 1,
    explanation: 'Effective technical communication requires clear, structured incident broadcasts highlighting operational impact, active triage status, and designated checkpoint intervals.',
  },
  {
    id: 5,
    category: 'Domain Knowledge',
    topic: 'Software Engineering & REST Architecture',
    question: 'In HTTP/1.1 RESTful web services, which of the following HTTP methods is defined as idempotent?',
    options: [
      'POST',
      'PUT',
      'PATCH',
      'CONNECT',
    ],
    correctIndex: 1,
    explanation: 'PUT and DELETE are idempotent; making multiple identical requests has the same outcome on server state as making a single request. POST is not idempotent.',
  },
];

interface SkillAssessmentViewProps {
  onCompleteAssessment?: (skillName: string, pointsGained: number) => void;
  onBackToDashboard?: () => void;
}

export const SkillAssessmentView: React.FC<SkillAssessmentViewProps> = ({
  onCompleteAssessment,
  onBackToDashboard,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 minutes timer
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Timer countdown
  useEffect(() => {
    if (!isTimerRunning || isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitAssessment();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isTimerRunning, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (qIndex: number, optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIdx,
    }));
  };

  const handleSubmitAssessment = () => {
    setIsSubmitted(true);
    setIsTimerRunning(false);
    if (onCompleteAssessment) {
      onCompleteAssessment('Programming', 12);
    }
  };

  // Calculate results
  const totalQuestions = assessmentQuestions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  let correctCount = 0;
  assessmentQuestions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctIndex) {
      correctCount += 1;
    }
  });
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const currentQ = assessmentQuestions[currentQuestionIndex];

  return (
    <div className="space-y-6">
      {/* Top Banner / Academic Test Details */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Department of Technical Examinations • Skill Diagnostic Test
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Comprehensive Skill Assessment 2026
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Standardized evaluation matrix for placement readiness and academic verification
          </p>
        </div>

        {/* Status / Timer bar */}
        {!isSubmitted ? (
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 px-4 shadow-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <Clock className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              <div className="text-xs">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-mono">
                  Time Remaining
                </span>
                <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="text-xs">
              <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-mono">
                Progress
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {answeredCount}/{totalQuestions} Answered
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Evaluation Completed & Recorded
            </span>
          </div>
        )}
      </div>

      {/* Category Tabs */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Programming', 'Database', 'Problem Solving', 'Communication', 'Domain Knowledge'].map(
              (cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-emerald-900 text-white font-semibold'
                        : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Standard: AICTE Skill Framework Compliant
          </span>
        </div>
      </div>

      {!isSubmitted ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question Interface */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
              {/* Question Meta Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold text-xs border border-emerald-200 dark:border-emerald-800">
                    Question {currentQuestionIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {currentQ.category} • {currentQ.topic}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Marks: 1.00 • Negative: 0.00
                </span>
              </div>

              {/* Question Statement */}
              <h2 className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed mb-4">
                {currentQ.question}
              </h2>

              {/* Code Snippet if applicable */}
              {currentQ.codeSnippet && (
                <div className="mb-4 rounded-md bg-slate-950 text-slate-200 p-3 font-mono text-xs overflow-x-auto border border-slate-800">
                  <pre>{currentQ.codeSnippet}</pre>
                </div>
              )}

              {/* Options */}
              <div className="space-y-2.5 mt-4">
                {currentQ.options.map((optionText, optIdx) => {
                  const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                  const optionLabel = String.fromCharCode(65 + optIdx); // A, B, C, D

                  return (
                    <label
                      key={optIdx}
                      onClick={() => handleSelectAnswer(currentQuestionIndex, optIdx)}
                      className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/40 text-slate-900 dark:text-white font-medium'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center h-5 w-5 rounded-full text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-emerald-900 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {optionLabel}
                      </div>
                      <span className="text-xs sm:text-sm leading-snug">{optionText}</span>
                    </label>
                  );
                })}
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Question
                </button>

                <div className="flex items-center gap-2">
                  {currentQuestionIndex < totalQuestions - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold shadow-xs transition-colors"
                    >
                      Save & Next
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-200" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitAssessment}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Final Submit Assessment
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <div className="space-y-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Question Palette
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {assessmentQuestions.map((_, idx) => {
                  const isAnswered = selectedAnswers[idx] !== undefined;
                  const isCurrent = idx === currentQuestionIndex;

                  let btnStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700';
                  if (isCurrent) {
                    btnStyle = 'ring-2 ring-emerald-900 bg-emerald-900 text-white font-bold';
                  } else if (isAnswered) {
                    btnStyle = 'bg-emerald-600 text-white font-semibold border-emerald-700';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`h-9 rounded text-xs transition-all flex items-center justify-center ${btnStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-600 inline-block" />
                  <span>Answered ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-slate-200 dark:bg-slate-700 inline-block" />
                  <span>Not Answered ({totalQuestions - answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full ring-2 ring-emerald-900 bg-emerald-900 inline-block" />
                  <span>Current Question</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleSubmitAssessment}
                  className="w-full py-2 rounded-md bg-slate-900 hover:bg-slate-950 text-white text-xs font-semibold text-center transition-colors"
                >
                  Submit Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Results Section */
        <div className="space-y-6">
          {/* Result Header Card */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider mb-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Official Skill Verification Report
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Examination Result: Verified Level 4 (Proficient)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Candidate ID: 22CS084 • Examination Date: 07-Mar-2026 • Status: Completed & Authenticated
                </p>
              </div>

              <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="text-center">
                  <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">
                    Score
                  </span>
                  <span className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">
                    {correctCount}/{totalQuestions}
                  </span>
                </div>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">
                    Percentage
                  </span>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    {scorePercent}%
                  </span>
                </div>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">
                    Proficiency
                  </span>
                  <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-1 block">
                    {scorePercent >= 80 ? 'Advanced' : scorePercent >= 60 ? 'Proficient' : 'Foundational'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Breakdown: Strong vs Weak Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Verified Strong Areas
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2 p-2.5 rounded bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Java OOP & Static Method Hiding:</strong> Demonstrated solid grasp of compiler resolution vs runtime polymorphism.
                  </div>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Technical Communication:</strong> Successfully identified production incident broadcast and escalation cadence.
                  </div>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Graph Theory & Asymptotics:</strong> Accurately recognized DFS cycle detection O(V + E) tight bound.
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Recommended Areas for Improvement
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2 p-2.5 rounded bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
                  <span className="font-bold text-amber-700 dark:text-amber-400">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">SQL Execution & Index Selectivity:</strong> Practice query optimizer explain plans and index function wrappers.
                  </div>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
                  <span className="font-bold text-amber-700 dark:text-amber-400">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">REST Idempotency & HTTP Standards:</strong> Review differences between PUT, POST, and PATCH semantics.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Question-by-Question Review */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Question Review & Detailed Explanations
              </h3>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {assessmentQuestions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isCorrect = userAns === q.correctIndex;

                return (
                  <div key={idx} className="p-4 sm:p-5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Q{idx + 1}. {q.category} — {q.topic}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct (+1.00)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-semibold">
                          <AlertCircle className="h-3.5 w-3.5" /> Incorrect (0.00)
                        </span>
                      )}
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">
                      {q.question}
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-850 p-2.5 rounded border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-800 dark:text-slate-200 block mb-0.5">
                        Explanation:
                      </strong>
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => {
                setIsSubmitted(false);
                setSelectedAnswers({});
                setCurrentQuestionIndex(0);
                setTimeLeft(900);
                setIsTimerRunning(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Assessment
            </button>

            {onBackToDashboard && (
              <button
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold transition-colors"
              >
                Return to Student Dashboard
                <ArrowRight className="h-3.5 w-3.5 text-emerald-200" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
