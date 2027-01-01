import React, { useState } from 'react';
import {
  Search,
  Check,
  ChevronRight,
  MapPin,
  CheckCircle2,
  Building2,
  Target,
  Briefcase,
} from 'lucide-react';

interface OpportunityFeedProps {
  onApplySuccess?: (opportunityId: string) => void;
  onNavigate: (view: string) => void;
}

export const OpportunityFeed: React.FC<OpportunityFeedProps> = ({
  onApplySuccess,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<string>('Internships');

  const [searchQuery, setSearchQuery] = useState<string>('');

  const [inspectingOpportunity, setInspectingOpportunity] =
    useState<any | null>(null);

  const [appliedRoleIds, setAppliedRoleIds] = useState<string[]>([]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = [
    'Internships',
    'Jobs',
    'Projects',
    'Training',
    'Certification',
    'Mentorship',
    'Industry Events',
    'Research',
    'Faculty Opportunities',
  ];

  const opportunitiesData = [
    {
      id: 'opp-1',
      title: 'Backend Developer Intern — Core Systems',
      organization: 'TMR Group',
      location: 'Bengaluru / Hybrid',
      duration: '6 Months (Jan – Jun 2027)',
      type: 'Internships',
      stipend: '₹45,000 / month',
      deadline: '25 Sep 2026',
      profileMatch: 91,
      skillsBreakdown: [
        {
          name: 'Java',
          verified: true,
          level: 82,
          required: 80,
          status: 'met' as const,
        },
        {
          name: 'SQL',
          verified: true,
          level: 75,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Git',
          verified: true,
          level: 84,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'REST APIs',
          verified: true,
          level: 78,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Spring Boot',
          verified: false,
          level: 42,
          required: 65,
          status: 'gap' as const,
        },
      ],
      requiredSkills: ['Java', 'SQL', 'Git', 'REST APIs', 'Spring Boot'],
      missingSkills: ['Spring Boot (Deficit: 23 points)'],
      matchReason:
        'Strong match because your verified Java, SQL, Git and REST API skills meet the role requirements.',
      improvementAdvice:
        'Improve Spring Boot to strengthen your profile.',
      description:
        'Incubation role working with senior distributed systems engineers on enterprise high-throughput message buses and PostgreSQL storage layers.',
    },

    {
      id: 'opp-2',
      title: 'Cloud Systems & Site Reliability Associate',
      organization: 'Tata Consultancy Services — Research & Innovation',
      location: 'Chennai / Hyderabad',
      duration: '3 Months Summer',
      type: 'Internships',
      stipend: '₹35,000 / month',
      deadline: '30 Sep 2026',
      profileMatch: 84,
      skillsBreakdown: [
        {
          name: 'Linux OS',
          verified: true,
          level: 80,
          required: 75,
          status: 'met' as const,
        },
        {
          name: 'Networking (TCP/IP)',
          verified: true,
          level: 75,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Python Scripting',
          verified: true,
          level: 72,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Docker',
          verified: false,
          level: 45,
          required: 65,
          status: 'gap' as const,
        },
      ],
      requiredSkills: ['Linux OS', 'Networking', 'Python', 'Docker'],
      missingSkills: ['Docker (Deficit: 20 points)'],
      matchReason:
        'High match based on verified Operating Systems and Computer Networks university coursework grades.',
      improvementAdvice:
        'Complete Docker containerization module to reach 95% compatibility.',
      description:
        'Hands-on deployment monitoring, observability logging with Prometheus/Grafana, and automated shell automation.',
    },

    {
      id: 'opp-3',
      title: 'Graduate Systems Engineer — Specialist',
      organization: 'Infosys Limited',
      location: 'Bengaluru / Pune',
      duration: 'Full-time Placement',
      type: 'Jobs',
      stipend: '₹9.5 LPA',
      deadline: '10 Oct 2026',
      profileMatch: 88,
      skillsBreakdown: [
        {
          name: 'Core CS (DSA)',
          verified: true,
          level: 80,
          required: 75,
          status: 'met' as const,
        },
        {
          name: 'OOP & Java',
          verified: true,
          level: 82,
          required: 75,
          status: 'met' as const,
        },
        {
          name: 'Relational DBs',
          verified: true,
          level: 75,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Microservices',
          verified: false,
          level: 42,
          required: 60,
          status: 'gap' as const,
        },
      ],
      requiredSkills: [
        'Data Structures',
        'OOP Java',
        'SQL',
        'Microservices',
      ],
      missingSkills: ['Microservices Design'],
      matchReason:
        'Eligible for Day-1 Campus placement drive based on verified academic and DSA records.',
      improvementAdvice:
        'Submit an audited capstone backend project to strengthen technical interview readiness.',
      description:
        'Specialist hiring track focused on modern digital transformation, enterprise cloud engineering, and architecture.',
    },

    {
      id: 'opp-4',
      title: 'Industry Capstone: FinTech Distributed Ledger & Audit Trail',
      organization: 'National Payments Corporation of India (NPCI) Lab',
      location: 'On-Campus / Virtual',
      duration: '8 Weeks Project',
      type: 'Projects',
      stipend: 'Grant & Certificate',
      deadline: '05 Oct 2026',
      profileMatch: 79,
      skillsBreakdown: [
        {
          name: 'Cryptography',
          verified: true,
          level: 75,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'Java / Go',
          verified: true,
          level: 82,
          required: 75,
          status: 'met' as const,
        },
        {
          name: 'Distributed Systems',
          verified: false,
          level: 50,
          required: 70,
          status: 'gap' as const,
        },
      ],
      requiredSkills: [
        'Cryptography',
        'Java',
        'Distributed Systems',
      ],
      missingSkills: ['Distributed Consensus'],
      matchReason:
        'Recommended based on academic performance in Information Security and Algorithms.',
      improvementAdvice:
        'Work with a faculty mentor on distributed consensus algorithms.',
      description:
        'Develop an auditable ledger component benchmarked against modern digital payment reconciliation requirements.',
    },

    {
      id: 'opp-5',
      title: 'Enterprise Spring Boot & Microservices Cohort',
      organization: 'SkillBridge Academia–Industry Joint Training',
      location: 'Department Lab / Online',
      duration: '4 Weeks Bridging',
      type: 'Training',
      stipend: 'University CA Credit',
      deadline: '18 Sep 2026',
      profileMatch: 100,
      skillsBreakdown: [
        {
          name: 'Java Prerequisite',
          verified: true,
          level: 82,
          required: 70,
          status: 'met' as const,
        },
        {
          name: 'OOP Fundamentals',
          verified: true,
          level: 85,
          required: 70,
          status: 'met' as const,
        },
      ],
      requiredSkills: ['Core Java', 'OOP'],
      missingSkills: [],
      matchReason:
        'Perfect match. You have met all entry prerequisites to close your primary Spring Boot skill gap.',
      improvementAdvice:
        'Immediate enrollment can strengthen eligibility for the upcoming recruitment cycle.',
      description:
        'Co-curated by software architects to provide hands-on practice in Spring Boot, Hibernate, Kafka, and CI/CD.',
    },

    {
      id: 'opp-6',
      title: 'Senior Engineering Leadership 1-on-1 Mentorship',
      organization: 'Wipro & IEEE Industry Mentorship Consortium',
      location: 'Monthly Virtual Sessions',
      duration: 'Semester Long',
      type: 'Mentorship',
      stipend: 'Executive Guidance',
      deadline: '15 Oct 2026',
      profileMatch: 95,
      skillsBreakdown: [
        {
          name: 'Academic Merit',
          verified: true,
          level: 84,
          required: 75,
          status: 'met' as const,
        },
        {
          name: 'Career Vision',
          verified: true,
          level: 90,
          required: 70,
          status: 'met' as const,
        },
      ],
      requiredSkills: [
        'Academic Merit',
        'Technical Foundation',
      ],
      missingSkills: [],
      matchReason:
        'High match based on verified technical accomplishments and faculty recommendation.',
      improvementAdvice:
        'Prepare your code portfolio for architectural critique.',
      description:
        'Paired with engineering leaders for resume reviews, system design mock sessions, and career navigation.',
    },
  ];

  const filteredOpportunities = opportunitiesData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.type === selectedCategory;

    const matchesSearch =
      item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.organization
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.requiredSkills.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  const handleApply = (opp: any) => {
    if (appliedRoleIds.includes(opp.id)) return;

    setAppliedRoleIds((prev) => [...prev, opp.id]);

    if (onApplySuccess) {
      onApplySuccess(opp.id);
    }

    setToastMessage(
      `Application submitted for "${opp.title}" at ${opp.organization}.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">

      {/* =====================================================
          TOAST
          ===================================================== */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 text-slate-900 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />

          <span className="text-xs font-medium">
            {toastMessage}
          </span>
        </div>
      )}

      {/* =====================================================
          HEADER
          ===================================================== */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">

        <div>
          <div className="flex items-center gap-2 mb-2">

            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              OPPORTUNITY ECOSYSTEM
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              EXPLAINABLE PROFILE MATCH
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Industry Opportunities & Drives
          </h1>

          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Explore internships, campus drives, projects, training and
            mentorship opportunities matched against your verified
            competencies.
          </p>
        </div>

        <button
          onClick={() => onNavigate('applications')}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 font-mono whitespace-nowrap"
        >
          View Submitted Applications ({appliedRoleIds.length + 4}) →
        </button>
      </div>

      {/* =====================================================
          CATEGORY FILTERS
          ===================================================== */}
      <div className="space-y-3">

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white border-emerald-600 font-semibold shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        {/* SEARCH */}
        <div className="relative w-full">

          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />

          <input
            type="text"
            placeholder="Search by company, title, or required skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 font-medium"
          />

        </div>
      </div>

      {/* =====================================================
          OPPORTUNITY FEED
          ===================================================== */}
      <div className="rounded-xl bg-white border border-slate-200 overflow-hidden divide-y divide-slate-200 shadow-sm">

        {filteredOpportunities.map((item) => {

          const isApplied = appliedRoleIds.includes(item.id);

          return (
            <div
              key={item.id}
              onClick={() => setInspectingOpportunity(item)}
              className="p-5 hover:bg-slate-50 transition-colors cursor-pointer group"
            >

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

                {/* LEFT */}
                <div className="space-y-2 max-w-2xl">

                  <div className="flex flex-wrap items-center gap-2">

                    <span className="text-xs font-mono font-bold text-emerald-700">
                      {item.organization}
                    </span>

                    <span className="text-slate-300">
                      •
                    </span>

                    <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>

                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 pt-1">

                    {item.requiredSkills.map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono px-2 py-1 rounded bg-slate-50 text-slate-600 border border-slate-200"
                      >
                        {sk}
                      </span>
                    ))}

                  </div>

                </div>

                {/* RIGHT */}
                <div className="flex items-center justify-between lg:justify-end gap-6 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-200">

                  <div className="text-left lg:text-right">

                    <div className="flex items-center lg:justify-end gap-2">

                      <span className="text-xs font-mono uppercase text-slate-500">
                        MATCH
                      </span>

                      <span
                        className={`text-sm font-mono font-black ${
                          item.profileMatch >= 90
                            ? 'text-emerald-600'
                            : item.profileMatch >= 75
                            ? 'text-emerald-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {item.profileMatch}%
                      </span>

                    </div>

                    <span className="text-[11px] text-slate-500 font-mono block mt-1">
                      {item.stipend} • Due {item.deadline}
                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    {isApplied ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 font-mono px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <Check className="h-3.5 w-3.5" />
                        Applied
                      </span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApply(item);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors shadow-sm"
                      >
                        Apply Now
                      </button>
                    )}

                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />

                  </div>

                </div>

              </div>

            </div>
          );
        })}

        {filteredOpportunities.length === 0 && (
          <div className="py-16 text-center">
            <Briefcase className="h-8 w-8 text-slate-300 mx-auto mb-3" />

            <p className="text-sm font-semibold text-slate-700">
              No opportunities found
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Try another category or search term.
            </p>
          </div>
        )}

      </div>

      {/* =====================================================
          OPPORTUNITY DETAILS MODAL
          ===================================================== */}
      {inspectingOpportunity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">

          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">

              <div className="pr-4">

                <div className="flex items-center gap-2 mb-1">

                  <Building2 className="h-4 w-4 text-emerald-600" />

                  <span className="text-[10px] font-mono uppercase text-emerald-700 font-bold">
                    {inspectingOpportunity.organization}
                  </span>

                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {inspectingOpportunity.title}
                </h3>

                <p className="text-xs text-slate-500 font-mono mt-2">
                  {inspectingOpportunity.location}
                  {' • '}
                  {inspectingOpportunity.stipend}
                  {' • '}
                  Deadline: {inspectingOpportunity.deadline}
                </p>

              </div>

              <div className="text-right shrink-0">

                <span className="text-[10px] font-mono text-slate-500 uppercase block">
                  PROFILE MATCH
                </span>

                <span className="text-2xl font-mono font-black text-emerald-600">
                  {inspectingOpportunity.profileMatch}%
                </span>

              </div>

            </div>

            {/* DESCRIPTION */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">

              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-emerald-600" />

                <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">
                  OPPORTUNITY OVERVIEW
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {inspectingOpportunity.description}
              </p>

            </div>

            {/* SKILL BREAKDOWN */}
            <div className="space-y-3">

              <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold block">
                EXPLAINABLE COMPETENCY MATCH BREAKDOWN
              </span>

              <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200 text-xs">

                {inspectingOpportunity.skillsBreakdown.map((sk: any) => {

                  const isMet = sk.status === 'met';

                  return (
                    <div
                      key={sk.name}
                      className="p-3 flex items-center justify-between font-mono"
                    >

                      <div className="flex items-center gap-2">

                        <span
                          className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isMet
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {isMet ? '✓' : '△'}
                        </span>

                        <span className="text-slate-800 font-medium">
                          {sk.name}
                        </span>

                      </div>

                      <div className="text-right text-[11px]">

                        <span
                          className={
                            isMet
                              ? 'text-emerald-700 font-bold'
                              : 'text-amber-700 font-bold'
                          }
                        >
                          Candidate: {sk.level}
                        </span>

                        <span className="text-slate-500">
                          {' '}
                          / Required: {sk.required}
                        </span>

                      </div>

                    </div>
                  );
                })}

              </div>
            </div>

            {/* MATCH EXPLANATION */}
            <div className="space-y-3">

              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-100">

                <span className="text-[10px] font-mono uppercase text-emerald-700 font-semibold block mb-1">
                  WHY THIS OPPORTUNITY MATCHES
                </span>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {inspectingOpportunity.matchReason}
                </p>

              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">

                <span className="text-[10px] font-mono uppercase text-amber-700 font-semibold block mb-1">
                  HOW TO IMPROVE YOUR MATCH
                </span>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {inspectingOpportunity.improvementAdvice}
                </p>

              </div>

            </div>

            {/* FOOTER */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <button
                onClick={() => setInspectingOpportunity(null)}
                className="text-xs font-medium text-slate-600 hover:text-emerald-700 transition-colors"
              >
                Close
              </button>

              <div className="flex items-center gap-3">

                {appliedRoleIds.includes(inspectingOpportunity.id) ? (

                  <span className="text-xs font-mono font-bold text-emerald-700">
                    ✓ Application submitted
                  </span>

                ) : (

                  <button
                    onClick={() => {
                      handleApply(inspectingOpportunity);
                      setInspectingOpportunity(null);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shadow-sm"
                  >
                    Submit Application
                  </button>

                )}

              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
};
