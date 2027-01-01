import React, { useState } from 'react';
import { StudentProfile } from '../../types';
import {
  Award,
  ExternalLink,
  Github,
  Linkedin,
  ShieldCheck,
  CheckCircle2,
  FileDown,
  Share2,
  Code2,
  Layers,
  GraduationCap,
  Check,
} from 'lucide-react';

interface DigitalPortfolioProps {
  student: StudentProfile;
}

export const DigitalPortfolio: React.FC<DigitalPortfolioProps> = ({
  student,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadTranscript = () => {
    setDownloading(true);

    setTimeout(() => {
      setDownloading(false);
      window.print();
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 text-slate-900">

      {/* =====================================================
          TOP ACTION BAR
          ===================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              SkillBridge • Verified Academic Portfolio
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Verified Digital Student Portfolio
          </h1>

          <p className="text-xs text-slate-500 mt-1">
            Academic record, verified projects, skills, certifications and
            continuous competency assessment.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={handleCopyLink}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors flex items-center gap-1.5"
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Share2 className="h-3.5 w-3.5" />
            )}

            {copiedLink ? 'Link Copied' : 'Share Portfolio'}
          </button>

          <button
            onClick={handleDownloadTranscript}
            disabled={downloading}
            className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <FileDown className="h-3.5 w-3.5" />

            {downloading
              ? 'Preparing Document...'
              : 'Download Transcript'}
          </button>

        </div>
      </div>

      {/* =====================================================
          MAIN PROFILE CARD
          ===================================================== */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">

        {/* PROFILE HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">

          <div className="flex items-center gap-4">

            <div className="h-16 w-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
              <img
                src={student.avatar}
                alt={student.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-2">

                <h2 className="text-lg font-bold text-slate-900">
                  {student.name}
                </h2>

                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Verified Candidate ✓
                </span>

              </div>

              <p className="text-xs text-slate-600 mt-1">
                Roll No:{' '}
                <strong className="font-mono text-slate-800">
                  {student.rollNumber}
                </strong>

                {' • '}

                {student.degree}
              </p>

              <p className="text-xs text-slate-500 mt-0.5">
                Semester {student.semester}
                {' • '}
                Cumulative GPA:{' '}
                <strong className="font-mono text-emerald-700">
                  {student.cgpa} / 10.0
                </strong>
              </p>

            </div>
          </div>

          {/* SOCIAL + SKILL DNA */}
          <div className="flex items-center gap-3">

            <a
              href={student.githubUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={student.linkedinUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-right">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Overall Skill DNA
              </span>

              <span className="font-mono text-base font-bold text-emerald-700">
                {student.skillDNAScore}%
              </span>
            </div>

          </div>
        </div>

        {/* =====================================================
            PROFILE SUMMARY
            ===================================================== */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">

          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
            Profile Summary
          </h4>

          <p className="text-xs text-slate-700 leading-relaxed">
            {student.bio}
          </p>

        </div>

        {/* =====================================================
            VERIFIED SKILLS
            ===================================================== */}
        <div>

          <div className="flex items-center justify-between mb-3">

            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-emerald-600" />
              Verified Technical Skills
            </h3>

            <span className="text-xs text-slate-500 font-mono">
              Diagnostic Assessments
            </span>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

            {student.skills.map((sk) => (
              <div
                key={sk.id}
                className="p-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between hover:border-emerald-200 transition-colors"
              >

                <div>

                  <span className="text-xs font-bold text-slate-900 block">
                    {sk.name}
                  </span>

                  <span className="text-[10px] text-slate-500">
                    Category: {sk.category}
                  </span>

                </div>

                <div className="text-right">

                  <span className="font-mono text-xs font-bold text-emerald-700 block">
                    {sk.proficiency}%
                  </span>

                  <span className="text-[10px] text-emerald-600 font-medium">
                    Verified ✓
                  </span>

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* =====================================================
            PROJECTS
            ===================================================== */}
        <div>

          <div className="flex items-center justify-between mb-3">

            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-emerald-600" />
              Completed Projects
            </h3>

            <span className="text-xs text-slate-500 font-mono">
              Faculty Audited & Git Committed
            </span>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {student.projects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-lg border border-slate-200 bg-white space-y-3 hover:border-emerald-200 transition-colors"
              >

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h4 className="text-sm font-bold text-slate-900">
                      {proj.title}
                    </h4>

                    <span className="text-[10px] text-slate-500 font-mono">
                      Completed: {proj.date}
                    </span>

                  </div>

                  <span className="px-2 py-1 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                    Faculty Verified
                  </span>

                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">

                  {proj.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {t}
                    </span>
                  ))}

                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">

                  <a
                    href={proj.githubRepo || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-700 hover:text-emerald-800 hover:underline font-medium text-xs flex items-center gap-1"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Repository
                  </a>

                  <span className="text-[11px] text-slate-500">
                    Faculty Verified
                  </span>

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* =====================================================
            CERTIFICATIONS + ACHIEVEMENTS
            ===================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">

          {/* CERTIFICATIONS */}
          <div>

            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-purple-600" />
              Certifications
            </h3>

            <div className="space-y-2">

              {student.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between"
                >

                  <div>

                    <span className="text-xs font-bold text-slate-900 block">
                      {cert.name}
                    </span>

                    <span className="text-[10px] text-slate-500">
                      {cert.issuer} • {cert.issueDate}
                    </span>

                  </div>

                  <span className="text-[11px] font-semibold text-emerald-700">
                    {cert.status} ✓
                  </span>

                </div>
              ))}

            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div>

            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-amber-600" />
              Achievements & Honors
            </h3>

            <div className="space-y-2">

              {student.achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-700 flex items-center gap-2"
                >

                  <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />

                  <span>{ach}</span>

                </div>
              ))}

            </div>
          </div>

        </div>

        {/* =====================================================
            VERIFICATION FOOTER
            ===================================================== */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500">

          <div className="flex items-center gap-2">

            <ShieldCheck className="h-4 w-4 text-emerald-600" />

            <span>
              SkillBridge verified academic & competency record
            </span>

          </div>

          <span className="font-mono text-[11px]">
            VERIFIED PROFILE
          </span>

        </div>

      </div>
    </div>
  );
};
