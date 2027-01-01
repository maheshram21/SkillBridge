import React, { useState } from 'react';
import { FacultyProfile, MentoredStudent } from '../../types';
import {
  Users,
  AlertTriangle,
  FileCheck,
  CheckCircle2,
  BookOpen,
  Send,
  TrendingUp,
  Search,
  Award,
  Check,
} from 'lucide-react';
import { MetricCard } from '../common/MetricCard';

interface FacultyDashboardProps {
  faculty: FacultyProfile;
  onSelectStudent?: (studentId: string) => void;
}

export const FacultyDashboard: React.FC<FacultyDashboardProps> = ({
  faculty,
  onSelectStudent,
}) => {
  const [students, setStudents] = useState<MentoredStudent[]>(faculty.assignedStudents);
  const [selectedStudent, setSelectedStudent] = useState<MentoredStudent | null>(
    faculty.assignedStudents[0] || null
  );
  const [mentoringNote, setMentoringNote] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleApproveNOC = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, nocApproved: true } : s))
    );
  };

  const handleAddNote = () => {
    if (!selectedStudent || !mentoringNote.trim()) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === selectedStudent.id
          ? {
              ...s,
              mentoringNotes: [
                ...s.mentoringNotes,
                `[Faculty Advisory - ${new Date().toLocaleDateString()}]: ${mentoringNote.trim()}`,
              ],
            }
          : s
      )
    );
    setSelectedStudent((prev) =>
      prev
        ? {
            ...prev,
            mentoringNotes: [
              ...prev.mentoringNotes,
              `[Faculty Advisory - ${new Date().toLocaleDateString()}]: ${mentoringNote.trim()}`,
            ],
          }
        : null
    );
    setMentoringNote('');
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.targetRole.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Faculty Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Department of Computer Science & Engineering • Academic Advisory Cell
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {faculty.name}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Designation: {faculty.designation} • Mentoring {students.length} assigned final & pre-final year students
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student name or roll..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-900"
            />
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Assigned Mentees"
          value={students.length}
          subtitle="B.Tech Final & Pre-Final Year"
          icon={Users}
          iconColor="text-emerald-900"
        />
        <MetricCard
          title="NOCs Approved"
          value={students.filter((s) => s.nocApproved).length}
          subtitle="Eligible for off-campus internships"
          icon={FileCheck}
          iconColor="text-emerald-600"
        />
        <MetricCard
          title="Interventions Needed"
          value={students.filter((s) => s.skillGaps.length > 0).length}
          subtitle="Students with critical skill gaps"
          icon={AlertTriangle}
          iconColor="text-amber-600"
        />
        <MetricCard
          title="Mean Placement Index"
          value="76%"
          subtitle="Based on verified assessment scores"
          icon={TrendingUp}
          iconColor="text-emerald-900"
        />
      </div>

      {/* Main Grid: Student Mentoring List & Mentoring Notes Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mentees Table */}
        <div className="lg:col-span-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Assigned Student Mentees ({filteredStudents.length})
            </h3>
            <span className="text-xs font-mono text-slate-400">Click to review advisory dossier</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredStudents.map((stud) => {
              const isSelected = selectedStudent?.id === stud.id;

              return (
                <div
                  key={stud.id}
                  onClick={() => setSelectedStudent(stud)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-l-4 border-emerald-900'
                      : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {stud.name}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          ({stud.rollNumber})
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {stud.targetRole}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span>CGPA: <strong className="text-slate-700 dark:text-slate-300 font-mono">{stud.cgpa}</strong></span>
                        <span>Readiness: <strong className="text-emerald-900 dark:text-emerald-400 font-mono">{stud.readinessScore}%</strong></span>
                        <span>
                          NOC: {stud.nocApproved ? (
                            <strong className="text-emerald-600">Approved ✓</strong>
                          ) : (
                            <strong className="text-amber-600">Pending</strong>
                          )}
                        </span>
                      </div>

                      {stud.skillGaps.length > 0 && (
                        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                          <span className="text-[10px] text-amber-700 font-medium">Gaps:</span>
                          {stud.skillGaps.map((g, idx) => (
                            <span
                              key={idx}
                              className="px-1.5 py-0.2 rounded text-[10px] bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      {!stud.nocApproved && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApproveNOC(stud.id);
                          }}
                          className="px-2.5 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
                        >
                          <FileCheck className="h-3 w-3" />
                          Approve NOC
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mentoring Log & Advisory Notes */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col h-[520px]">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3 mb-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              Faculty Mentoring Dossier
            </h3>
            {selectedStudent ? (
              <p className="text-xs text-slate-500 mt-0.5">
                Active Student: <strong className="text-slate-900 dark:text-white">{selectedStudent.name}</strong> ({selectedStudent.rollNumber})
              </p>
            ) : (
              <p className="text-xs text-slate-400">Select a student mentee to log guidance</p>
            )}
          </div>

          {/* Notes History */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {selectedStudent?.mentoringNotes.map((note, idx) => (
              <div
                key={idx}
                className="p-3 rounded bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                {note}
              </div>
            ))}
          </div>

          {/* New Note Form */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 mt-2 space-y-2">
            <textarea
              rows={3}
              placeholder="Record academic progress, lab evaluation, or remediation advice..."
              value={mentoringNote}
              onChange={(e) => setMentoringNote(e.target.value)}
              className="w-full p-2 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-900 resize-none"
            />
            <button
              onClick={handleAddNote}
              disabled={!mentoringNote.trim()}
              className="w-full py-2 rounded bg-emerald-900 hover:bg-emerald-950 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <Send className="h-3.5 w-3.5" />
              Log Faculty Advisory Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
