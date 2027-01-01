import React, { useState } from 'react';
import { CheckCircle2, Target } from 'lucide-react';
import { StudentProfile } from '../../types';

const CAREER_PATHS = [
  {
    name: 'Backend Engineering',
    skills: ['Java', 'SQL', 'REST', 'Spring'],
    baseline: 76,
  },
  {
    name: 'Full-Stack Development',
    skills: ['React', 'REST', 'SQL', 'Git'],
    baseline: 68,
  },
  {
    name: 'Cloud Infrastructure',
    skills: ['Docker', 'AWS', 'Kubernetes', 'Terraform'],
    baseline: 54,
  },
];

export const SkillMatchVisualizer: React.FC<{
  student: StudentProfile;
}> = ({ student }) => {
  const [path, setPath] = useState(CAREER_PATHS[0]);

  const matches = path.skills.filter((req) =>
    student.skills.some((skill) =>
      skill.name.toLowerCase().includes(req.toLowerCase())
    )
  );

  const score = Math.min(
    96,
    Math.round((path.baseline + matches.length * 4) / 1.16)
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm">
      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-600">
            <Target className="h-4 w-4" />

            <span className="text-[10px] font-mono font-semibold uppercase tracking-widest">
              Skill Match Engine
            </span>
          </div>

          <h2 className="mt-1 text-lg font-bold text-slate-900">
            Choose a career path
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Compare your verified skills against the competencies required for
            different career paths.
          </p>
        </div>

        <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
          LIVE PROFILE SIGNAL
        </span>
      </div>

      {/* CAREER PATH BUTTONS */}
      <div className="flex flex-wrap gap-2">
        {CAREER_PATHS.map((option) => {
          const selected = path.name === option.name;

          return (
            <button
              key={option.name}
              type="button"
              onClick={() => setPath(option)}
              className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-all border ${
                selected
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              {option.name}
            </button>
          );
        })}
      </div>

      {/* SCORE + COMPETENCIES */}
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center">
        {/* READINESS */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">
              Profile readiness
            </span>

            <strong className="font-mono text-xl font-bold text-slate-900">
              {score}%
            </strong>
          </div>

          {/* Progress bar */}
          <div className="h-3 overflow-hidden rounded-full bg-slate-100 border border-slate-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${score}%` }}
            />
          </div>

          <div className="flex justify-between mt-2">
            <p className="text-[11px] text-slate-500">
              Matched against current placement benchmarks.
            </p>

            <span className="text-[11px] font-mono font-semibold text-emerald-600">
              {matches.length}/{path.skills.length} matched
            </span>
          </div>
        </div>

        {/* REQUIRED COMPETENCIES */}
        <div className="border-l border-slate-200 pl-5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Required Competencies
          </span>

          <div className="mt-3 space-y-2">
            {path.skills.map((skill) => {
              const matched = matches.includes(skill);

              return (
                <div
                  key={skill}
                  className="flex items-center gap-2 text-xs"
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      matched
                        ? 'text-emerald-500'
                        : 'text-slate-300'
                    }`}
                  />

                  <span
                    className={
                      matched
                        ? 'text-slate-800 font-medium'
                        : 'text-slate-500'
                    }
                  >
                    {skill}
                  </span>

                  {matched && (
                    <span className="ml-auto text-[9px] font-mono uppercase text-emerald-600 font-semibold">
                      Matched
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};