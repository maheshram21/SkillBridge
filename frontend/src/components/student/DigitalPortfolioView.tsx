import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  BookOpen,
  Code,
  Briefcase,
  ExternalLink,
  Download,
  CheckCircle2,
  FileText,
  Calendar,
  Building,
  UserCheck,
} from 'lucide-react';
import { CertificationItem, StudentProfile } from '../../types';
import { CredentialVerificationDrawer } from './CredentialVerificationDrawer';

interface DigitalPortfolioViewProps {
  student: StudentProfile;
  onNavigate: (view: string) => void;
}

export const DigitalPortfolioView: React.FC<DigitalPortfolioViewProps> = ({
  student,
  onNavigate,
}) => {
  const [activeSection, setActiveSection] = useState<string>('skills');
  const [selectedCredential, setSelectedCredential] =
    useState<CertificationItem | null>(null);

  const portfolioSections = [
    { id: 'skills', label: 'Verified Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'internships', label: 'Internships' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'assessments', label: 'Industry Assessments' },
  ];

  const verifiedSkillsData = [
    {
      skill: 'Java Enterprise Edition',
      level: 'Advanced (82/100)',
      sources: [
        {
          type: 'Assessment',
          detail: 'Proctored Core Java & Multithreading Exam (88%)',
        },
        {
          type: 'Project',
          detail: 'Inventory Management REST API System',
        },
        {
          type: 'Course',
          detail: 'CS-204 Object Oriented Design (Grade: A)',
        },
      ],
      verifier: 'Dr. K. Ramanathan (Professor of Computer Science)',
      date: 'Aug 2026',
    },
    {
      skill: 'SQL & Database Optimization',
      level: 'Proficient (75/100)',
      sources: [
        {
          type: 'Assessment',
          detail: 'DBMS Practical Examination (Score: 82/100)',
        },
        {
          type: 'Project',
          detail: 'Normalized Schema with B-Tree Indexes',
        },
      ],
      verifier: 'University Academic Examination Board',
      date: 'Jul 2026',
    },
    {
      skill: 'Version Control & Git',
      level: 'Advanced (84/100)',
      sources: [
        {
          type: 'Project',
          detail: 'Enterprise Git Workflow with GitHub Actions CI/CD',
        },
        {
          type: 'Course',
          detail: 'Software Engineering Laboratory',
        },
      ],
      verifier: 'GitHub Education Campus Verification Protocol',
      date: 'Sep 2026',
    },
    {
      skill: 'RESTful API Engineering',
      level: 'Proficient (78/100)',
      sources: [
        {
          type: 'Project',
          detail: 'JWT Authenticated Microservices with OpenAPI Spec',
        },
        {
          type: 'Assessment',
          detail: 'Web Frameworks Diagnostic Test',
        },
      ],
      verifier: 'Department of Technical Education',
      date: 'Aug 2026',
    },
  ];

  const verifiedProjects = [
    {
      title: 'High-Throughput Distributed Inventory Management System',
      stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'REST API'],
      summary:
        'Architected an ACID-compliant multi-tier inventory engine capable of sustaining 1,200 transactional write operations per second with optimistic database locking.',
      repoUrl: 'github.com/karthik-academic/inventory-core',
      verificationSource:
        'Academic Capstone Review Committee & Industry Mentor',
      gradeAwarded: '19.5 / 20 (Continuous Assessment)',
      date: 'Aug 2026',
    },
    {
      title: 'Network Traffic Packet Analyzer & Anomaly Sentinel',
      stack: ['C++', 'Python', 'Raw Sockets', 'Wireshark Integration'],
      summary:
        'Engineered a low-level packet capture filter analyzing TCP headers, detecting ARP spoofing attempts and logging SYN flood signatures in real-time.',
      repoUrl: 'github.com/karthik-academic/packet-sentinel',
      verificationSource: 'Faculty Laboratory Audit — Prof. S. Narayanan',
      gradeAwarded: 'Exemplary Laboratory Deliverable',
      date: 'May 2026',
    },
  ];

  const verifiedCertifications: CertificationItem[] = [
    {
      id: 'cert-001',
      name: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services',
      credentialId: 'AWS-293849102-SB',
      issueDate: 'May 2026',
      status: 'Verified',
    },
    {
      id: 'cert-002',
      name: 'PostgreSQL Advanced Query Tuning & Administration',
      issuer: 'Linux Foundation / edX',
      credentialId: 'LF-DB-881920',
      issueDate: 'Mar 2026',
      status: 'Verified',
    },
  ];

  const verifiedInternships = [
    {
      role: 'Junior Software Engineering Trainee',
      organization: 'Vortex Systems India Pvt. Ltd.',
      duration: 'May 2025 – Jul 2025 (8 Weeks)',
      supervisor: 'Anand Deshmukh (Lead Architect)',
      nocReference: 'NOC-NITK-2025-084-VERIFIED',
      feedbackSummary:
        'Demonstrated strong discipline in writing unit tests with JUnit and participating in sprint standups. Fast learner on code refactoring.',
      status: 'University Endorsed',
    },
  ];

  const verifiedAchievements = [
    {
      title: 'Institutional technical project finalist',
      event: 'Internal Selection Round 2026',
      rank: 'Rank 1 / 48 Teams in Software Category',
      verifyingAuthority: 'College Innovation & Incubation Council (IIC)',
      date: 'Aug 2026',
    },
    {
      title: 'Top 5% Percentile in National Coding Benchmark',
      event: 'All-India Computer Science Assessment',
      rank: '96.2 Percentile (Algorithms & Data Structures)',
      verifyingAuthority: 'National Technical Testing Authority',
      date: 'Jun 2026',
    },
  ];

  const verifiedAssessments = [
    {
      assessmentName: 'Core CS Diagnostic',
      date: '28 Aug 2026',
      score: '84 / 100',
      percentile: '92nd Percentile Nationwide',
      proctoredBy: 'University T&P Cell Automated Testing Sandbox',
      strongAreas: [
        'Object Oriented Programming',
        'Algorithm Design',
        'Transaction Isolation',
      ],
      areasForImprovement: [
        'Distributed Caching',
        'Microservices Actuator',
      ],
    },
    {
      assessmentName: 'Database Systems & SQL Optimization Matrix',
      date: '15 Aug 2026',
      score: '75 / 100',
      percentile: '81st Percentile Nationwide',
      proctoredBy: 'University Examination Portal',
      strongAreas: ['Relational Joins', 'Primary Key Indexing'],
      areasForImprovement: [
        'B-Tree Depth Tuning',
        'EXPLAIN ANALYZE Parsing',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 text-slate-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              INSTITUTIONAL DOSSIER
            </span>

            <span className="text-slate-500">•</span>

            <span className="text-[10px] font-mono text-emerald-600 font-semibold uppercase flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-emerald-600" />
              DIGITALLY VERIFIED BY T&P CELL
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Verified Digital Academic & Skill Portfolio
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            A tamper-evident career record where every competence, project,
            and certification is backed by verifiable institutional provenance.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold px-4 py-2 text-slate-800 transition-colors"
        >
          <Download className="h-3.5 w-3.5 text-emerald-600" />
          <span>Export Institutional Dossier (PDF)</span>
        </button>
      </div>

      {/* Candidate Dossier Overview Banner */}
      <div className="p-6 rounded-lg bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            CANDIDATE NAME
          </span>
          <span className="text-base font-bold text-slate-900 block mt-0.5">
            Mahesh Ram
          </span>
          <span className="text-xs text-slate-600">
            B.Tech CSE (2026–27)
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            ACADEMIC RECORD
          </span>
          <span className="text-base font-bold text-slate-900 block mt-0.5">
            CGPA 8.42 / 10.0
          </span>
          <span className="text-xs text-emerald-600">
            Zero Active Backlogs
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            TARGET SPECIALIZATION
          </span>
          <span className="text-base font-bold text-emerald-600 block mt-0.5">
            Backend & Cloud Systems
          </span>
          <span className="text-xs text-slate-600">
            76% Ready (8/11 Met)
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 block">
            INSTITUTIONAL ENDORSEMENT
          </span>
          <span className="text-base font-bold text-emerald-600 block mt-0.5">
            Tier-1 Cleared
          </span>
          <span className="text-xs text-slate-600">
            Approved by Career Cell
          </span>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto scrollbar-none pb-px">
        {portfolioSections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveSection(sec.id)}
            className={`px-4 py-2.5 text-xs font-semibold tracking-tight transition-colors whitespace-nowrap border-b-2 ${
              activeSection === sec.id
                ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Section Content Panels */}
      <div className="space-y-6">
        {/* SECTION 1: VERIFIED SKILLS */}
        {activeSection === 'skills' && (
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
              COMPETENCIES SUPPORTED BY MULTI-SOURCE PROVENANCE
            </span>

            <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">
              {verifiedSkillsData.map((item) => (
                <div key={item.skill} className="p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {item.skill}
                      </h3>

                      <span className="text-xs font-mono text-emerald-600 font-semibold">
                        {item.level}
                      </span>
                    </div>

                    <div className="text-left sm:text-right text-[11px] text-slate-500 font-mono">
                      <span>Verified: {item.date}</span>

                      <span className="block text-slate-700 font-sans font-medium">
                        {item.verifier}
                      </span>
                    </div>
                  </div>

                  {/* Verification Sources */}
                  <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-emerald-600 font-semibold block">
                      VERIFICATION SOURCES:
                    </span>

                    <ul className="space-y-1 text-xs text-slate-600">
                      {item.sources.map((src, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                          <strong className="text-slate-800">
                            {src.type}:
                          </strong>

                          {src.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 2: PROJECTS */}
        {activeSection === 'projects' && (
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase text-slate-500 font-semibold block">
              ACADEMIC CAPSTONES & AUDITED REPOSITORIES
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {verifiedProjects.map((proj) => (
                <div
                  key={proj.title}
                  className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>{proj.date}</span>

                      <span className="text-emerald-600 font-semibold">
                        {proj.gradeAwarded}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {proj.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.stack.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
                    <div className="text-slate-500 text-[11px]">
                      Audited by:{' '}
                      <strong className="text-slate-800">
                        {proj.verificationSource}
                      </strong>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-emerald-600 font-mono text-[11px]">
                        {proj.repoUrl}
                      </span>

                      <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 3: CERTIFICATIONS */}
        {activeSection === 'certifications' && (
          <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">
            {verifiedCertifications.map((c) => (
              <button
                key={c.credentialId}
                type="button"
                onClick={() => setSelectedCredential(c)}
                className="w-full p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {c.name}
                    </span>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {c.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    Issuer:{' '}
                    <strong className="text-slate-800">
                      {c.issuer}
                    </strong>{' '}
                    • Issued: {c.issueDate}
                  </p>

                  <span className="text-[11px] font-mono text-slate-500">
                    Credential ID: {c.credentialId}
                  </span>
                </div>

                <div className="shrink-0 text-xs font-mono text-emerald-600 underline">
                  Verify credential →
                </div>
              </button>
            ))}
          </div>
        )}

        {/* SECTION 4: INTERNSHIPS */}
        {activeSection === 'internships' && (
          <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">
            {verifiedInternships.map((int) => (
              <div key={int.nocReference} className="p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {int.role}
                    </h3>

                    <p className="text-xs text-slate-600">
                      {int.organization} • {int.duration}
                    </p>
                  </div>

                  <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                    {int.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600 italic bg-slate-50 p-3 rounded border border-slate-200">
                  "{int.feedbackSummary}"
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>Supervisor: {int.supervisor}</span>

                  <span>
                    Institutional Clearance: {int.nocReference}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 5: ACHIEVEMENTS */}
        {activeSection === 'achievements' && (
          <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">
            {verifiedAchievements.map((ach) => (
              <div
                key={ach.title}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    {ach.title}
                  </h3>

                  <p className="text-xs text-emerald-600 font-medium">
                    {ach.rank}
                  </p>

                  <p className="text-xs text-slate-600">
                    {ach.event} • Verifying Authority:{' '}
                    {ach.verifyingAuthority}
                  </p>
                </div>

                <span className="text-xs font-mono text-slate-500">
                  {ach.date}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 6: INDUSTRY ASSESSMENTS */}
        {activeSection === 'assessments' && (
          <div className="rounded-lg bg-white border border-slate-200 divide-y divide-slate-200">
            {verifiedAssessments.map((ass) => (
              <div key={ass.assessmentName} className="p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {ass.assessmentName}
                    </h3>

                    <p className="text-xs text-slate-500 font-mono">
                      Proctored on: {ass.date} • {ass.proctoredBy}
                    </p>
                  </div>

                  <div className="text-left sm:text-right font-mono">
                    <span className="text-base font-bold text-emerald-600">
                      {ass.score}
                    </span>

                    <span className="text-xs text-slate-500 block">
                      {ass.percentile}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded bg-white border border-slate-200">
                    <span className="text-[10px] font-mono uppercase text-emerald-600 font-semibold block mb-1">
                      VERIFIED STRONG AREAS:
                    </span>

                    <div className="flex flex-wrap gap-1">
                      {ass.strongAreas.map((a) => (
                        <span
                          key={a}
                          className="text-slate-700 font-medium"
                        >
                          • {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded bg-white border border-slate-200">
                    <span className="text-[10px] font-mono uppercase text-amber-600 font-semibold block mb-1">
                      TARGETED INTERVENTIONS:
                    </span>

                    <div className="flex flex-wrap gap-1">
                      {ass.areasForImprovement.map((a) => (
                        <span key={a} className="text-slate-600">
                          • {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedCredential && (
        <CredentialVerificationDrawer
          credential={selectedCredential}
          studentName={student.name}
          onClose={() => setSelectedCredential(null)}
        />
      )}
    </div>
  );
};
