import React, { useState } from 'react';
import { OpportunityItem } from '../../types';
import {
  Briefcase,
  MapPin,
  Calendar,
  Search,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Send,
  Building2,
  FileText,
  Check,
  ChevronRight,
  Info,
  X,
} from 'lucide-react';

interface InternshipMatcherProps {
  opportunities: OpportunityItem[];
  onApply: (opportunityId: string) => void;
}

export const InternshipMatcher: React.FC<InternshipMatcherProps> = ({
  opportunities,
  onApply,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Internship' | 'Full-time'>('All');
  const [appliedIds, setAppliedIds] = useState<string[]>(
    opportunities.filter((o) => o.applied).map((o) => o.id)
  );
  const [selectedDetailsOpp, setSelectedDetailsOpp] = useState<OpportunityItem | null>(null);

  const handleApplyClick = (opp: OpportunityItem) => {
    if (appliedIds.includes(opp.id)) return;
    setAppliedIds((prev) => [...prev, opp.id]);
    onApply(opp.id);
  };

  const filtered = opportunities.filter((opp) => {
    const matchesSearch =
      opp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'All' || opp.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Training & Placement Cell (T&P) • Industry Partnerships
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Campus Internship & Opportunity Matching
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Approved employer openings mapped directly against your verified student skill profile
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 px-3 py-1.5 text-xs font-semibold">
            {filtered.length} Active Openings Matched
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by company, job role, or location (e.g., TMR Group, Bengaluru)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-900 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Type:</span>
          <div className="flex gap-1">
            {(['All', 'Internship', 'Full-time'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  typeFilter === type
                    ? 'bg-emerald-900 text-white font-semibold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities List */}
      <div className="space-y-4">
        {filtered.map((opp) => {
          const isApplied = appliedIds.includes(opp.id);
          const matchedSkills = opp.requiredSkills.filter((s) => s.status === 'matched');
          const needsImprovement = opp.requiredSkills.filter((s) => s.status !== 'matched');

          return (
            <div
              key={opp.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs hover:border-slate-300 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Company & Role Details */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-emerald-950 dark:text-emerald-300">
                      {opp.company}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {opp.location}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {opp.type}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {opp.stipendOrSalary}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {opp.role}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Application Deadline: {opp.applicationDeadline} • AICTE Approved Academic Internship
                  </p>
                </div>

                {/* Match percentage & Actions */}
                <div className="flex items-center gap-4 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 dark:border-slate-800">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">
                      Skill Match
                    </span>
                    <span className="text-xl font-bold font-mono text-emerald-900 dark:text-emerald-400">
                      {opp.matchPercentage}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedDetailsOpp(opp)}
                      className="px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      id={`apply-btn-${opp.id}`}
                      onClick={() => handleApplyClick(opp)}
                      disabled={isApplied}
                      className={`px-3.5 py-2 rounded-md text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 ${
                        isApplied
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                          : 'bg-emerald-900 hover:bg-emerald-950 text-white'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          Applied
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Apply Now
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Matched vs Needs Improvement Skills Section */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
                  <span className="font-semibold text-emerald-900 dark:text-emerald-300 block mb-1.5 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Matched Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedSkills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-100/70 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded bg-amber-50/40 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
                  <span className="font-semibold text-amber-900 dark:text-amber-300 block mb-1.5 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                    Needs Improvement:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {needsImprovement.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-100/70 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details Modal */}
      {selectedDetailsOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-400 uppercase">
                  {selectedDetailsOpp.company}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedDetailsOpp.role}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDetailsOpp(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="grid grid-cols-2 gap-2 p-3 rounded bg-slate-50 dark:bg-slate-800">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">Location</span>
                  <strong className="text-slate-900 dark:text-white">{selectedDetailsOpp.location}</strong>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">Stipend / Salary</span>
                  <strong className="text-slate-900 dark:text-white">{selectedDetailsOpp.stipendOrSalary}</strong>
                </div>
                <div className="mt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">Employment Type</span>
                  <strong className="text-slate-900 dark:text-white">{selectedDetailsOpp.type}</strong>
                </div>
                <div className="mt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">Placement Match</span>
                  <strong className="text-emerald-900 dark:text-emerald-400 font-mono">{selectedDetailsOpp.matchPercentage}%</strong>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">
                  Candidate Fit & Skill Alignment:
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedDetailsOpp.whyYouMatch}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">
                  University Placement Compliance:
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Approved under University Industry Collaboration MoU. Students are eligible for No Objection Certificate (NOC) and 8th semester industry credit waiver.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setSelectedDetailsOpp(null)}
                className="px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleApplyClick(selectedDetailsOpp);
                  setSelectedDetailsOpp(null);
                }}
                disabled={appliedIds.includes(selectedDetailsOpp.id)}
                className="px-4 py-2 rounded-md bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold disabled:opacity-50"
              >
                {appliedIds.includes(selectedDetailsOpp.id) ? 'Already Applied' : 'Confirm & Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
