import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Target,
  ArrowRight,
  BookOpen,
  Clock,
  Building2,
  ChevronRight,
  ClipboardList,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { StudentProfile, OpportunityItem, LearningRoadmap } from '../../types';
import { studentSkillRecords } from '../../data/mockData';

interface StudentDashboardProps {
  student: StudentProfile;
  opportunities: OpportunityItem[];
  roadmap: LearningRoadmap;
  onNavigate: (view: string) => void;
  onLaunchAssessment: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  opportunities,
  roadmap,
  onNavigate,
  onLaunchAssessment,
}) => {
  const topOpportunity =
    opportunities.find((o) => o.company.includes('ABC')) || opportunities[0];

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return 'Good morning';
    } else if (hour < 17) {
      return 'Good afternoon';
    } else if (hour < 21) {
      return 'Good evening';
    } else {
      return 'Good night';
    }
  };

  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                Roll No: 25NG1A05E5
              </span>

              <span className="text-xs text-slate-500">
                Semester 6 • Section A
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {greeting}, {student.name}
            </h1>

            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {student.department} • Academic Year: 2026–27 • {student.college}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="dash-take-assessment-btn"
              onClick={() => onNavigate('skill-assessment')}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-colors"
            >
              <ClipboardList className="h-4 w-4 text-emerald-200" />
              Take Skill Assessment
            </button>

            <button
              id="dash-gap-analysis-btn"
              onClick={() => onNavigate('skill-gap')}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2 text-xs font-semibold shadow-xs transition-colors"
            >
              <Target className="h-4 w-4 text-slate-500" />
              Skill Gap Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider">
              Overall Skill Score
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
          </div>

          <div className="text-2xl font-bold text-slate-900">72%</div>

          <p className="text-xs text-slate-500 mt-1">
            Baseline across 8 validated skills
          </p>

          <div className="mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-700 rounded-full"
              style={{ width: '72%' }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider">
              Placement Readiness
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
          </div>

          <div className="text-2xl font-bold text-slate-900">68%</div>

          <p className="text-xs text-slate-500 mt-1">
            Based on mock tests, GPA & projects
          </p>

          <div className="mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full"
              style={{ width: '68%' }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider">
              Active Applications
            </span>
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
          </div>

          <div className="text-2xl font-bold text-slate-900">4</div>

          <p className="text-xs text-slate-500 mt-1">
            3 under review, 1 shortlisted
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium">
            <Clock className="h-3 w-3" />
            Next drive: TMR Group (Aug 24)
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider">
              Completed Assessments
            </span>
            <span className="h-2 w-2 rounded-full bg-amber-600" />
          </div>

          <div className="text-2xl font-bold text-slate-900">8</div>

          <p className="text-xs text-slate-500 mt-1">
            Latest: Data Structures (Score: 65/80)
          </p>

          <div className="mt-3 flex items-center gap-1 text-[11px] text-slate-500 font-medium">
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            All proctored evaluations verified
          </div>
        </div>
      </div>

      {/* My Skills */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              My Skills
            </h2>

            <p className="text-xs text-slate-500">
              Verified skill inventory mapped against national academic and
              industry standards
            </p>
          </div>

          <button
            onClick={() => onNavigate('skill-assessment')}
            className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
          >
            Update Skills
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Skill</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Proficiency</th>
                <th className="px-4 py-3">Evidence</th>
                <th className="px-4 py-3">Last Updated</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {studentSkillRecords.map((item) => (
                <tr
                  key={item.skill}
                  className="hover:bg-slate-50/60 transition-colors"
                >
                  <td className="px-5 py-3 font-semibold text-slate-900">
                    {item.skill}
                  </td>

                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {item.level}
                    </span>
                  </td>

                  <td className="px-4 py-3 w-44">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-700 rounded-full"
                          style={{ width: `${item.proficiency}%` }}
                        />
                      </div>

                      <span className="font-mono font-medium text-slate-700 text-[11px]">
                        {item.proficiency}%
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-slate-600">
                    {item.evidence}
                  </td>

                  <td className="px-4 py-3 text-slate-500 font-mono text-[11px]">
                    {item.lastUpdated}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onNavigate('skill-gap')}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Secondary Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Target Role */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-emerald-800" />

                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Target Role
                </h3>
              </div>

              <span className="text-[11px] font-semibold text-slate-500">
                Primary Goal
              </span>
            </div>

            <h4 className="text-base font-bold text-slate-900 mb-1">
              Software Developer
            </h4>

            <p className="text-xs text-slate-500 mb-4">
              Required vs Current skills comparison across core curriculum:
            </p>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Java</span>
                  <span className="font-mono text-[11px]">
                    72% / 80% (Gap: 8%)
                  </span>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-700 rounded-full"
                    style={{ width: '72%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span className="flex items-center gap-1 text-amber-700">
                    <AlertCircle className="h-3 w-3" />
                    SQL
                  </span>

                  <span className="font-mono text-[11px] text-amber-700 font-semibold">
                    58% / 75% (Gap: 17%)
                  </span>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-600 rounded-full"
                    style={{ width: '58%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Data Structures</span>

                  <span className="font-mono text-[11px]">
                    65% / 80% (Gap: 15%)
                  </span>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-700 rounded-full"
                    style={{ width: '65%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Git & GitHub</span>

                  <span className="font-mono text-[11px] text-emerald-700 font-semibold">
                    70% / 70% (Target Met)
                  </span>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200">
            <button
              id="dash-open-skill-gap-btn"
              onClick={() => onNavigate('skill-gap')}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 py-2 text-xs font-semibold transition-colors"
            >
              View Skill Gap Analysis
              <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Learning Plan */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-800" />

                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Current Training Plan
                </h3>
              </div>

              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                In Progress
              </span>
            </div>

            <h4 className="text-base font-bold text-slate-900 mb-1">
              Next Module: SQL Fundamentals
            </h4>

            <p className="text-xs text-slate-500 mb-3">
              Curriculum intervention addressing the 17% database skill gap.
            </p>

            <div className="p-3 rounded border border-slate-200 bg-slate-50/70 space-y-2 mb-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">
                  Module Progress
                </span>

                <span className="font-mono font-bold text-emerald-900">
                  60% Completed
                </span>
              </div>

              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-800 rounded-full"
                  style={{ width: '60%' }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>Estimated completion: 7 days</span>
                <span>4 of 6 topics done</span>
              </div>
            </div>

            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>Joins & Aggregations (Completed)</span>
              </div>

              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>Subqueries & Views (Completed)</span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-900 font-medium">
                <Clock className="h-3.5 w-3.5 text-emerald-700" />
                <span>Indexes & Performance Tuning (Next)</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200">
            <button
              id="dash-open-learning-plan-btn"
              onClick={() => onNavigate('learning-path')}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white py-2 text-xs font-semibold shadow-xs transition-colors"
            >
              Open Learning Plan
              <ArrowRight className="h-3.5 w-3.5 text-emerald-200" />
            </button>
          </div>
        </div>

        {/* Recommended Internship */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-emerald-800" />

                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Recommended Internship
                </h3>
              </div>

              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                87% Match
              </span>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="h-4 w-4 text-slate-400" />

                <span className="text-xs font-semibold text-slate-600">
                  {topOpportunity?.company}
                </span>

                <span className="text-xs text-slate-400">
                  • {topOpportunity?.location}
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-900">
                {topOpportunity?.role}
              </h4>

              <p className="text-xs text-slate-500 mt-1">
                {topOpportunity?.stipend} • {topOpportunity?.duration}
              </p>
            </div>

            <div className="p-3 rounded border border-slate-200 bg-slate-50/70 text-xs space-y-2 mb-3">
              <div>
                <span className="font-semibold text-slate-700 block mb-1">
                  Matched Skills:
                </span>

                <div className="flex flex-wrap gap-1">
                  {['Java', 'Git & GitHub', 'Problem Solving'].map((skill) => (
                    <span
                      key={skill}
                      className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                    >
                      {skill} ✓
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-1 border-t border-slate-200">
                <span className="font-semibold text-slate-700 block mb-0.5 text-[11px]">
                  Needs Improvement:
                </span>

                <span className="text-[11px] text-amber-700">
                  Spring Boot (Scheduled in Week 3 of learning plan)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200">
            <button
              id="dash-view-internships-btn"
              onClick={() => onNavigate('internships')}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 py-2 text-xs font-semibold transition-colors"
            >
              View Internships
              <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};