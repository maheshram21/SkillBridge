import React, { useState } from 'react';
import { PlacementEvaluation } from '../../types';
import {
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Award,
  CheckCircle2,
  RefreshCw,
  Building2,
  Briefcase,
  FileCheck,
  Send,
  MessageSquare,
  Check,
  ChevronRight,
  ListTodo,
} from 'lucide-react';

interface PlacementSimulatorProps {
  initialEvaluation: PlacementEvaluation;
}

export const PlacementSimulator: React.FC<PlacementSimulatorProps> = ({
  initialEvaluation,
}) => {
  const [selectedCompanyKey, setSelectedCompanyKey] = useState<string>('TCS');
  const [isInterviewActive, setIsInterviewActive] = useState<boolean>(false);
  const [studentAnswer, setStudentAnswer] = useState<string>('');
  const [interviewSubmitted, setInterviewSubmitted] = useState<boolean>(false);

  const companyProfiles: Record<
    string,
    {
      company: string;
      role: string;
      readinessScore: number;
      qualifyCutoff: number;
      sections: { name: string; score: number; benchmark: number }[];
      actionItems: string[];
      notes: string;
    }
  > = {
    TCS: {
      company: 'TCS (Digital Cadre)',
      role: 'Associate Software Engineer',
      readinessScore: 78,
      qualifyCutoff: 75,
      sections: [
        { name: 'Technical Aptitude', score: 82, benchmark: 75 },
        { name: 'Coding & Problem Solving', score: 74, benchmark: 75 },
        { name: 'Core Fundamentals: OS, DBMS, Networks', score: 68, benchmark: 70 },
        { name: 'Communication / Soft Skills', score: 80, benchmark: 75 },
      ],
      actionItems: [
        'Complete 2 more medium SQL problem sets (focus on GROUP BY with HAVING & Self Joins)',
        'Attempt Mock Technical Assessment 2 in Data Structures (Trees & Graphs)',
        'Review Operating System deadlock avoidance algorithms and semaphores',
      ],
      notes: 'Eligible for TCS Digital written round. Improve Core CS Fundamentals by 2% to guarantee technical interview clearance.',
    },
    Infosys: {
      company: 'Infosys (Specialist Programmer)',
      role: 'Specialist Programmer / DSE',
      readinessScore: 74,
      qualifyCutoff: 80,
      sections: [
        { name: 'Technical Aptitude', score: 78, benchmark: 75 },
        { name: 'Coding & Problem Solving', score: 70, benchmark: 85 },
        { name: 'Core Fundamentals: OS, DBMS, Networks', score: 72, benchmark: 75 },
        { name: 'Communication / Soft Skills', score: 82, benchmark: 70 },
      ],
      actionItems: [
        'Solve 5 dynamic programming and backtracking questions on HackerRank / Lab portal',
        'Revise SQL indexing, B-Trees, and Normalization up to BCNF',
        'Review TCP/IP handshake and HTTP status code protocols',
      ],
      notes: 'Requires 6% improvement in advanced competitive programming to clear Specialist Programmer bracket.',
    },
    Startup: {
      company: 'Product Startup (TMR Group)',
      role: 'Junior Full Stack Developer',
      readinessScore: 84,
      qualifyCutoff: 75,
      sections: [
        { name: 'Technical Aptitude', score: 85, benchmark: 75 },
        { name: 'Coding & Problem Solving', score: 80, benchmark: 75 },
        { name: 'Core Fundamentals: OS, DBMS, Networks', score: 78, benchmark: 70 },
        { name: 'Communication / Soft Skills', score: 86, benchmark: 75 },
      ],
      actionItems: [
        'Submit GitHub repository link of NeuroVision or Library project for faculty audit',
        'Prepare architectural justification for RESTful API endpoint design and rate limiting',
      ],
      notes: 'Profile strongly exceeds startup criteria. High probability of selection in technical round.',
    },
    Cognizant: {
      company: 'Cognizant (GenC Next)',
      role: 'Digital Engineer Specialist',
      readinessScore: 81,
      qualifyCutoff: 75,
      sections: [
        { name: 'Technical Aptitude', score: 84, benchmark: 75 },
        { name: 'Coding & Problem Solving', score: 76, benchmark: 75 },
        { name: 'Core Fundamentals: OS, DBMS, Networks', score: 75, benchmark: 70 },
        { name: 'Communication / Soft Skills', score: 85, benchmark: 75 },
      ],
      actionItems: [
        'Practice cloud computing fundamentals (AWS / Azure basics)',
        'Attempt 1 full-length timed diagnostic exam in placement portal',
      ],
      notes: 'Profile satisfies GenC Next criteria. Keep continuous problem-solving practice active.',
    },
  };

  const activeProfile = companyProfiles[selectedCompanyKey] || companyProfiles['TCS'];

  const handleInterviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentAnswer.trim()) return;
    setInterviewSubmitted(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Training & Placement Assessment Cell
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Placement Readiness Simulator
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Simulate campus placement evaluation metrics, benchmark qualification cutoffs, and identify action items
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsInterviewActive(!isInterviewActive)}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              isInterviewActive
                ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                : 'bg-emerald-900 hover:bg-emerald-950 text-white'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            {isInterviewActive ? 'Close Technical Viva' : 'Practice Technical Viva'}
          </button>
        </div>
      </div>

      {/* Target Company & Role Selection Tabs */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3 block">
          Select Target Hiring Company & Role Benchmark
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(companyProfiles).map(([key, data]) => {
            const isSelected = selectedCompanyKey === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setSelectedCompanyKey(key);
                  setInterviewSubmitted(false);
                }}
                className={`p-3 rounded-lg text-left border transition-colors ${
                  isSelected
                    ? 'border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/40 ring-1 ring-emerald-900'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {data.company}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-900 dark:text-emerald-400">
                    {data.readinessScore}%
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  {data.role}
                </p>
                <div className="mt-2 text-[10px] text-slate-400 font-mono">
                  Cutoff: {data.qualifyCutoff}%
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Card with Overall Score & Sections Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Overall Readiness Card */}
        <div className="lg:col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Readiness Status
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {activeProfile.company}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Target Role: <strong>{activeProfile.role}</strong>
            </p>
          </div>

          {/* Large Readiness Score Gauge */}
          <div className="my-6 text-center">
            <div className="inline-flex flex-col items-center justify-center h-36 w-36 rounded-full border-4 border-emerald-900/20 dark:border-emerald-700/30 bg-slate-50 dark:bg-slate-800/60 p-4">
              <span className="text-4xl font-extrabold font-mono text-emerald-900 dark:text-emerald-400">
                {activeProfile.readinessScore}%
              </span>
              <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 mt-1">
                Readiness Score
              </span>
            </div>

            <div className="mt-4">
              {activeProfile.readinessScore >= activeProfile.qualifyCutoff ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Qualified for Technical Round (Cutoff: {activeProfile.qualifyCutoff}%)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                  Short of Cutoff ({activeProfile.qualifyCutoff}%) by {activeProfile.qualifyCutoff - activeProfile.readinessScore}%
                </span>
              )}
            </div>
          </div>

          <div className="p-3 rounded bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {activeProfile.notes}
          </div>
        </div>

        {/* Right Column: Sections Competency Breakdown */}
        <div className="lg:col-span-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Sectional Competency Breakdown
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Standard university campus recruitment assessment dimensions
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Passing Benchmark: 70-75%
              </span>
            </div>

            <div className="space-y-4">
              {activeProfile.sections.map((sec, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-800 dark:text-slate-200">
                      {sec.name}
                    </span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400 text-[11px]">Benchmark: {sec.benchmark}%</span>
                      <span
                        className={`font-bold ${
                          sec.score >= sec.benchmark
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {sec.score}%
                      </span>
                    </div>
                  </div>

                  <div className="h-2 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded transition-all duration-500 ${
                        sec.score >= sec.benchmark ? 'bg-emerald-900 dark:bg-emerald-600' : 'bg-amber-500'
                      }`}
                      style={{ width: `${sec.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Items to Qualify */}
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <ListTodo className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              Action Items to Qualify
            </h4>
            <div className="space-y-2">
              {activeProfile.actionItems.map((action, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300"
                >
                  <span className="font-mono font-bold text-emerald-900 dark:text-emerald-400 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span className="flex-1">{action}</span>
                  <span className="text-[10px] font-semibold text-slate-500 bg-white dark:bg-slate-700 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-600">
                    Mandatory
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Technical Viva / Mock Interview Practice Panel */}
      {isInterviewActive && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold text-emerald-900 dark:text-emerald-400 uppercase">
                Technical Viva & Mock Interview Practice
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                Targeted Technical Question for {activeProfile.company}
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Academic Viva Evaluation
            </span>
          </div>

          <div className="p-3.5 rounded bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
            <p className="font-semibold text-slate-900 dark:text-white mb-1">
              Interviewer Prompt (Technical Panel):
            </p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              "In your laboratory projects or coursework, explain how you implemented database normalization and handled query execution latency when performing multi-table inner joins."
            </p>
          </div>

          {!interviewSubmitted ? (
            <form onSubmit={handleInterviewSubmit} className="space-y-3">
              <textarea
                rows={3}
                value={studentAnswer}
                onChange={(e) => setStudentAnswer(e.target.value)}
                placeholder="Type your technical response here (e.g., explain index structures, foreign key constraints, explain plan analysis)..."
                className="w-full p-3 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-900 focus:outline-none"
              />
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  Evaluated on technical clarity, terminology, and conciseness.
                </span>
                <button
                  type="submit"
                  disabled={!studentAnswer.trim()}
                  className="px-4 py-2 rounded bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold disabled:opacity-50 transition-colors flex items-center gap-1.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit for Faculty Rubric Evaluation
                </button>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Faculty Rubric Feedback Generated
                </span>
                <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300">
                  Score: 8.5 / 10
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Strengths:</strong> Clear explanation of B-Tree indexing and foreign key constraints. Appropriate use of engineering vocabulary.
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Area for Improvement:</strong> Mention database execution plans (<code className="font-mono bg-white dark:bg-slate-800 px-1 py-0.5 rounded">EXPLAIN ANALYZE</code>) to showcase real-world debugging depth.
              </p>
              <button
                onClick={() => {
                  setInterviewSubmitted(false);
                  setStudentAnswer('');
                }}
                className="mt-2 text-xs text-emerald-900 dark:text-emerald-400 hover:underline font-semibold"
              >
                Practice Another Technical Question
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
