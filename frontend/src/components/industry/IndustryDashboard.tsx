import React, { useState } from 'react';
import { IndustryProfile, CandidateMatch } from '../../types';
import {
  Briefcase,
  Users,
  PlusCircle,
  Search,
  CheckCircle2,
  Calendar,
  Building2,
  TrendingUp,
  X,
  FileCheck,
  Check,
} from 'lucide-react';
import { MetricCard } from '../common/MetricCard';

interface IndustryDashboardProps {
  industry: IndustryProfile;
  onViewCandidateDNA?: (candidateId: string) => void;
}

export const IndustryDashboard: React.FC<IndustryDashboardProps> = ({
  industry,
  onViewCandidateDNA,
}) => {
  const [candidates, setCandidates] = useState<CandidateMatch[]>(industry.rankedCandidates);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState<boolean>(false);
  const [scheduledIds, setScheduledIds] = useState<string[]>([]);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(
    industry.rankedCandidates.filter((c) => c.status === 'shortlisted').map((c) => c.id)
  );

  // New role form state
  const [newRoleTitle, setNewRoleTitle] = useState<string>('Junior Software Engineer (Backend)');
  const [newRoleDesc, setNewRoleDesc] = useState<string>(
    'Develop scalable microservices, manage database schemas, and participate in code reviews.'
  );
  const [newRoleSkills, setNewRoleSkills] = useState<string>('Java, Spring Boot, SQL, REST APIs, Git');
  const [newRoleStipend, setNewRoleStipend] = useState<string>('₹35,000 / month');

  const handleShortlist = (candId: string) => {
    if (shortlistedIds.includes(candId)) {
      setShortlistedIds(shortlistedIds.filter((id) => id !== candId));
    } else {
      setShortlistedIds([...shortlistedIds, candId]);
    }
  };

  const handleScheduleInterview = (candId: string) => {
    if (!scheduledIds.includes(candId)) {
      setScheduledIds([...scheduledIds, candId]);
    }
  };

  const handlePublishRole = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Recruiter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Industry Talent Acquisition Portal • Campus Placement Drive
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {industry.companyName}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Institutional recruitment console • Matching candidates using verified academic skill matrices and proctored test results
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="open-publish-role-modal-btn"
            onClick={() => setIsPublishModalOpen(true)}
            className="px-3.5 py-2 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <PlusCircle className="h-4 w-4" />
            Define Role Requirements
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Open Requisitions"
          value={industry.openPositions}
          subtitle="Full-Stack & Systems Engineering"
          icon={Briefcase}
          iconColor="text-emerald-900"
        />
        <MetricCard
          title="Applications Received"
          value={industry.applicationsReceived}
          subtitle="From accredited engineering colleges"
          icon={Users}
          iconColor="text-slate-700"
        />
        <MetricCard
          title="Shortlisted Candidates"
          value={shortlistedIds.length}
          subtitle="Ready for technical interviews"
          icon={CheckCircle2}
          iconColor="text-emerald-600"
        />
        <MetricCard
          title="Average Candidate Match"
          value={`${industry.averageMatchRate}%`}
          subtitle="Verified skill profile vs requirement"
          icon={TrendingUp}
          iconColor="text-emerald-900"
        />
      </div>

      {/* Candidate Shortlist */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Pre-Screened Candidates (Junior Software Engineer Intern)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ranked objectively based on continuous verified skill matrix, project audit scores, and proctored assessment marks
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {candidates.length} Profiles Matched
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {candidates.map((cand) => {
            const isShortlisted = shortlistedIds.includes(cand.id);
            const isScheduled = scheduledIds.includes(cand.id);

            return (
              <div
                key={cand.id}
                className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                {/* Candidate Info */}
                <div className="flex items-start gap-3.5">
                  <div className="h-11 w-11 rounded-md overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {cand.name}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="text-xs text-slate-600 dark:text-slate-400">
                        {cand.university}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
                        CGPA: {cand.cgpa}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[11px] font-semibold text-slate-500 mr-1">
                        Verified Skills:
                      </span>
                      {cand.topSkills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                      <strong className="text-emerald-900 dark:text-emerald-400">Alignment Note:</strong>{' '}
                      {cand.whyMatched}
                    </p>
                  </div>
                </div>

                {/* Score & Actions */}
                <div className="flex items-center gap-4 shrink-0 justify-between lg:justify-end border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 dark:border-slate-800">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block">
                      Skill Match
                    </span>
                    <span className="text-xl font-bold font-mono text-emerald-900 dark:text-emerald-400">
                      {cand.matchPercentage}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShortlist(cand.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                        isShortlisted
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {isShortlisted ? 'Shortlisted ✓' : 'Shortlist'}
                    </button>

                    <button
                      onClick={() => handleScheduleInterview(cand.id)}
                      disabled={isScheduled}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                        isScheduled
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-emerald-900 hover:bg-emerald-950 text-white'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {isScheduled ? 'Interview Scheduled' : 'Schedule Interview'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Publish Role Modal */}
      {isPublishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
          <div className="w-full max-w-lg rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
                Define Role Requirements & Skill Matrix
              </h3>
              <button
                onClick={() => setIsPublishModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePublishRole} className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Job Role Title
                </label>
                <input
                  type="text"
                  value={newRoleTitle}
                  onChange={(e) => setNewRoleTitle(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-900"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Required Skill Matrix (Comma Separated)
                </label>
                <input
                  type="text"
                  value={newRoleSkills}
                  onChange={(e) => setNewRoleSkills(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Location Type
                  </label>
                  <select className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white">
                    <option>Bengaluru, Karnataka (Hybrid)</option>
                    <option>Hyderabad, Telangana (Onsite)</option>
                    <option>Remote (Pan-India)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Stipend / CTC
                  </label>
                  <input
                    type="text"
                    value={newRoleStipend}
                    onChange={(e) => setNewRoleStipend(e.target.value)}
                    className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Role Description & Expectations
                </label>
                <textarea
                  rows={3}
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-900"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsPublishModalOpen(false)}
                  className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white font-semibold shadow-xs"
                >
                  Publish & Match Students
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
