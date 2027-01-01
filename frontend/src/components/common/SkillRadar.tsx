import React, { useState } from 'react';
import { SkillItem } from '../../types';
import { Sparkles, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';

interface SkillRadarProps {
  skills: SkillItem[];
  onSkillClick?: (skill: SkillItem) => void;
  showAssessAction?: boolean;
  onLaunchAssessment?: () => void;
}

export const SkillRadar: React.FC<SkillRadarProps> = ({
  skills,
  onSkillClick,
  showAssessAction = true,
  onLaunchAssessment,
}) => {
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  // SVG Radar setup
  const size = 320;
  const center = size / 2;
  const radius = center - 40;
  const total = skills.length;

  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 / total) * index - Math.PI / 2;
    const distance = (value / 100) * radius;
    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle),
    };
  };

  // Polygon points
  const points = skills
    .map((skill, index) => {
      const { x, y } = getCoordinates(index, skill.proficiency);
      return `${x},${y}`;
    })
    .join(' ');

  // Grid levels (20%, 40%, 60%, 80%, 100%)
  const levels = [20, 40, 60, 80, 100];

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Skill DNA Matrix
            </h3>
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified DNA
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Continuous multidimensional proficiency mapping across 10 core competencies
          </p>
        </div>

        {showAssessAction && (
          <button
            id="launch-skill-assessment-btn"
            onClick={onLaunchAssessment}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Quick Skill Assessment
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Radar Graphic */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[290px] h-auto overflow-visible select-none"
          >
            {/* Background grid concentric circles / polygons */}
            {levels.map((lvl) => {
              const ringPoints = skills
                .map((_, i) => {
                  const { x, y } = getCoordinates(i, lvl);
                  return `${x},${y}`;
                })
                .join(' ');
              return (
                <polygon
                  key={lvl}
                  points={ringPoints}
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                  strokeDasharray={lvl === 100 ? 'none' : '3 3'}
                />
              );
            })}

            {/* Radial axis lines */}
            {skills.map((_, i) => {
              const { x, y } = getCoordinates(i, 100);
              return (
                <line
                  key={i}
                  x1={center}
                  y1={center}
                  x2={x}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
              );
            })}

            {/* Data Polygon */}
            <polygon
              points={points}
              fill="rgba(99, 102, 241, 0.22)"
              stroke="rgb(99, 102, 241)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              className="transition-all duration-300"
            />

            {/* Interactive Data Points */}
            {skills.map((skill, index) => {
              const { x, y } = getCoordinates(index, skill.proficiency);
              const isHovered = hoveredSkill?.id === skill.id;
              const isCriticalGap = skill.proficiency < 40;

              return (
                <g
                  key={skill.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={() => onSkillClick?.(skill)}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? 7 : 4.5}
                    fill={isCriticalGap ? '#9A4D4D' : '#5B6B57'}
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="transition-all duration-150"
                  />
                </g>
              );
            })}
          </svg>

          {/* Hovered Skill Floating Badge */}
          {hoveredSkill && (
            <div className="absolute bottom-2 bg-slate-900/90 text-white dark:bg-white dark:text-slate-900 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg backdrop-blur-sm pointer-events-none transition-all">
              {hoveredSkill.name}: <span className="font-mono text-indigo-300 dark:text-indigo-600">{hoveredSkill.proficiency}%</span> ({hoveredSkill.category})
            </div>
          )}
        </div>

        {/* Skill Proficiency Bars breakdown */}
        <div className="lg:col-span-6 space-y-2.5">
          {skills.map((skill) => {
            const isHigh = skill.proficiency >= 75;
            const isMedium = skill.proficiency >= 50 && skill.proficiency < 75;
            const isLow = skill.proficiency < 50;

            const barColor = isHigh
              ? 'bg-emerald-500'
              : isMedium
              ? 'bg-indigo-500'
              : 'bg-rose-500';

            return (
              <div
                key={skill.id}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => onSkillClick?.(skill)}
                className={`p-2 rounded-xl transition-colors cursor-pointer border ${
                  hoveredSkill?.id === skill.id
                    ? 'bg-slate-50 dark:bg-slate-800/80 border-indigo-300 dark:border-indigo-700'
                    : 'border-transparent hover:bg-slate-50/60 dark:hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <span>{skill.name}</span>
                    {skill.verified ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <AlertCircle className="h-3 w-3 text-amber-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      {skill.category}
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {skill.proficiency}%
                    </span>
                  </div>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${barColor} transition-all duration-500`}
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
