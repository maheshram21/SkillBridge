import React, { useState } from 'react';
import {
  Plus,
  CheckCircle2,
} from 'lucide-react';

interface CollaborationViewProps {
  onNavigate?: (view: string) => void;
}

export const CollaborationView: React.FC<CollaborationViewProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // The 9 specific areas of Academia–Industry Collaboration
  const collaborationCategories = [
    'All',
    'Industry Projects',
    'Mentorship',
    'Guest Lectures',
    'Workshops',
    'Innovation Challenges',
    'Research Collaboration',
    'Faculty Internships',
    'FDPs',
    'Consultancy',
  ];

  const collaborationInitiatives = [
    {
      id: 'col-1',
      title: 'Automated UPI Reconciliation Engine — Distributed Capstone',
      category: 'Industry Projects',
      partnerEntity: 'National Payments Corporation of India (NPCI)',
      leadFaculty: 'Dr.Puli Danaiah (Professor, CSE)',
      participantsCount: '4 Student Engineering Teams (16 Students)',
      status: 'Active • Milestone 2',
      duration: 'Aug 2026 – Dec 2026',
      description:
        'Live enterprise problem statement solving real-time ledger consistency, transaction isolation, and failover recovery across clustered database shards.',
      deliverables: 'Audited Git Repository + Production Deployment Benchmark',
    },
    {
      id: 'col-2',
      title: 'Principal Systems Architect Mentorship Track',
      category: 'Mentorship',
      partnerEntity: 'TMR Group Engineering Council',
      leadFaculty: 'T&P Cell Industry Advisory Board',
      participantsCount: '24 Pre-Placement Students',
      status: 'Ongoing • Bi-weekly Sessions',
      duration: 'Academic Year 2026–27',
      description:
        'One-on-one architectural guidance pairing senior corporate engineering leaders with high-potential students for code reviews, mock design interviews, and career navigation.',
      deliverables: 'Individual Capstone Architecture Audit + Recommendation Letter',
    },
    {
      id: 'col-3',
      title: 'High-Concurrency Distributed Systems & Kafka Event Streams',
      category: 'Guest Lectures',
      partnerEntity: 'Swiggy & Uber Infrastructure Labs',
      leadFaculty: 'Dept. of Information Technology',
      participantsCount: '320 Students Attended',
      status: 'Completed (Recorded in Vault)',
      duration: '04 Sep 2026',
      description:
        'Technical deep-dive delivered by Senior Staff Engineer into partitioning strategies, consumer group rebalancing, and exactly-once message semantics.',
      deliverables: 'Technical Lecture Notes + Open-Source Lab Exercise',
    },
    {
      id: 'col-4',
      title: 'Kubernetes Multi-Cluster Orchestration & GitOps Bootcamp',
      category: 'Workshops',
      partnerEntity: 'Red Hat Academic Alliance',
      leadFaculty: 'Cloud Computing Centre of Excellence',
      participantsCount: '80 Certified Students',
      status: 'Scheduled • 22 Sep 2026',
      duration: '3 Days Intensive Practical',
      description:
        'Hands-on laboratory workshop covering ArgoCD declarative deployments, Helm charts, ingress controllers, and zero-trust mesh networking.',
      deliverables: 'Industry Certificate of Competence',
    },
    {
      id: 'col-5',
      title: 'Institutional Innovation Challenge Sandbox',
      category: 'Innovation Challenges',
      partnerEntity: 'Ministry of Education Innovation Cell & NASSCOM',
      leadFaculty: 'College Innovation & Incubation Council (IIC)',
      participantsCount: '48 Registered Teams',
      status: 'Grand Finale Evaluation',
      duration: 'Sep – Nov 2026',
      description:
        'Institutional prototyping space supporting student solutions to academic and industry challenges.',
      deliverables: 'Functional Web Applications + Cloud Run Production Deployments',
    },
    {
      id: 'col-6',
      title: 'Generative AI & LLM Fine-Tuning for Indian Vernacular Languages',
      category: 'Research Collaboration',
      partnerEntity: 'Google Research India & AI4Bharat',
      leadFaculty: 'Faculty Mentor (AI Lab Director)',
      participantsCount: '6 Research Scholars + 8 UG Fellows',
      status: 'Phase 2 Modeling',
      duration: '18 Months Joint Grant',
      description:
        'Joint research initiative developing parameter-efficient fine-tuning (LoRA) on Indic speech and text corpora, with compute resources provisioned by industry partners.',
      deliverables: 'Joint Peer-Reviewed Conference Publications (NeurIPS/ACL)',
    },
    {
      id: 'col-7',
      title: 'Faculty Summer Sabbatical in Cloud DevOps & SRE Practices',
      category: 'Faculty Internships',
      partnerEntity: 'Infosys Center of Excellence',
      leadFaculty: 'Prof. S. Narayanan (Associate Professor)',
      participantsCount: '4 Deputed Faculty Members',
      status: 'Clearance Granted by Academic Senate',
      duration: '8 Weeks Immersive',
      description:
        'Corporate sabbatical placing university educators directly inside production site reliability engineering teams to modernize university lab curriculum.',
      deliverables: 'Revamped Department Lab Syllabus + Faculty White Paper',
    },
    {
      id: 'col-8',
      title: 'AICTE-Approved FDP: Modern Full-Stack Microservices Architecture',
      category: 'FDPs',
      partnerEntity: 'Tata Consultancy Services Academic Directorate',
      leadFaculty: 'Dean of Faculty Development',
      participantsCount: '65 Faculty Participants Across 18 Engineering Colleges',
      status: 'Registration Open',
      duration: '5 Days (Oct 2026)',
      description:
        'Faculty Development Program equipping university professors with pedagogical methods for teaching Spring Boot 3, Docker containerization, and automated CI/CD pipelines.',
      deliverables: 'AICTE Certification Credits + Standardized Teaching Modules',
    },
    {
      id: 'col-9',
      title: 'Supply Chain Route Optimization & Telemetry Analytics',
      category: 'Consultancy',
      partnerEntity: 'Mahindra Logistics Ltd.',
      leadFaculty: 'Dept. of Operational Research & CSE',
      participantsCount: '3 Faculty Consultants + 4 Student Analysts',
      status: 'Contract Signed (₹14.5 Lakhs Grant)',
      duration: 'Academic Year 2026–27',
      description:
        'Institutional technical consultancy applying integer linear programming and real-time GPS tracking to minimize fleet empty-running mileage across South Indian corridors.',
      deliverables: 'Proprietary Optimization Engine + University Patent Application',
    },
  ];

  const filteredInitiatives = collaborationInitiatives.filter(
    (item) =>
      selectedCategory === 'All' || item.category === selectedCategory
  );

  const handleRegister = (title: string) => {
    setToastMessage(
      `Formal interest logged for "${title}". Department coordinator notified.`
    );

    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 text-slate-800 px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />

          <span className="text-xs font-medium">
            {toastMessage}
          </span>
        </div>
      )}

      {/* Header Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              CORE REQUIREMENT
            </span>

            <span className="text-slate-400">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase">
              ACADEMIA–INDUSTRY INTEGRATION
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Industry–Academia Collaborative Initiatives
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Direct institutional partnerships connecting university classrooms,
            faculty research, and student engineering teams with corporate
            enterprises.
          </p>
        </div>

        <button
          onClick={() => handleRegister('New Institutional MoUs')}
          className="inline-flex items-center gap-2 rounded bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold px-4 py-2 text-white transition-colors shadow-sm"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Propose Collaborative Project</span>
        </button>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {collaborationCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-emerald-600 text-white font-semibold'
                : 'bg-white text-slate-600 hover:text-emerald-700 border border-slate-200 hover:border-emerald-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Collaborative Initiatives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredInitiatives.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col justify-between space-y-5 hover:border-emerald-200 hover:shadow-sm transition-all"
          >

            <div className="space-y-3">

              {/* Category + Duration */}
              <div className="flex items-center justify-between text-[11px] font-mono gap-3">
                <span className="text-emerald-600 uppercase font-semibold">
                  {item.category}
                </span>

                <span className="text-slate-500 text-right">
                  {item.duration}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {item.title}
              </h3>

              {/* Partner + Faculty */}
              <div className="space-y-1 text-xs">

                <p className="text-slate-600">
                  Partner:{' '}
                  <strong className="text-slate-900 font-semibold">
                    {item.partnerEntity}
                  </strong>
                </p>

                <p className="text-slate-500 font-mono text-[11px]">
                  Faculty Lead: {item.leadFaculty}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {item.description}
              </p>
            </div>

            {/* Bottom Section */}
            <div className="pt-3 border-t border-slate-200 space-y-3 text-xs">

              <div className="flex items-start justify-between gap-3 text-[11px] font-mono text-slate-500">
                <span>
                  Cohort: {item.participantsCount}
                </span>

                <span className="text-emerald-600 font-semibold text-right">
                  {item.status}
                </span>
              </div>

              <button
                onClick={() => handleRegister(item.title)}
                className="w-full bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200 hover:border-emerald-600 font-semibold text-xs py-2 rounded transition-colors"
              >
                Participate / Register →
              </button>
            </div>

          </div>
        ))}

      </div>

      {/* Empty State */}
      {filteredInitiatives.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No initiatives found
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Try selecting another collaboration category.
          </p>
        </div>
      )}

    </div>
  );
};
