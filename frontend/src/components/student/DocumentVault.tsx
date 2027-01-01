import React, { useState } from 'react';
import { DocumentItem } from '../../types';
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Trash2,
  ShieldCheck,
  FileCheck2,
  Check,
} from 'lucide-react';

interface DocumentVaultProps {
  documents: DocumentItem[];
  onUploadDocument: (doc: DocumentItem) => void;
}

export const DocumentVault: React.FC<DocumentVaultProps> = ({
  documents,
  onUploadDocument,
}) => {
  const [docList, setDocList] = useState<DocumentItem[]>(documents);
  const [selectedType, setSelectedType] = useState<string>('Resume');
  const [downloadNotification, setDownloadNotification] = useState<string | null>(null);

  const handleSimulateUpload = () => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: `${selectedType} - Verified AY 2025-26`,
      type: selectedType as any,
      uploadDate: 'Just now',
      status: 'verified',
      fileSize: '1.4 MB',
      verificationDetails: 'Verified by University Academic Registrar via DigiLocker API',
    };
    setDocList((prev) => [newDoc, ...prev]);
    onUploadDocument(newDoc);
  };

  const handleDownload = (title: string) => {
    setDownloadNotification(`Downloaded verified copy: ${title}`);
    setTimeout(() => setDownloadNotification(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
              Academic Registrar & Credential Repository
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Academic Document & Credential Vault
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Repository for verified resumes, semester grade sheets, internship NOC certificates, and project approvals
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            DigiLocker & NEP-2020 Compliant
          </span>
        </div>
      </div>

      {downloadNotification && (
        <div className="p-3 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{downloadNotification}</span>
        </div>
      )}

      {/* Upload Box */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Upload className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              Upload Academic Credential for Faculty Verification
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Upload verified PDF/DOCX copies for university T&P screening and semester internship clearance.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:border-emerald-900"
            >
              <option value="Resume">Resume / ATS CV</option>
              <option value="Certificate">Industry Certification (NPTEL/AWS)</option>
              <option value="MarkSheet">Semester Mark Sheet</option>
              <option value="ProjectReport">Capstone Project Report</option>
              <option value="NOC">University Internship NOC</option>
            </select>

            <button
              id="upload-doc-simulator-btn"
              onClick={handleSimulateUpload}
              className="rounded-md bg-emerald-900 hover:bg-emerald-950 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-colors whitespace-nowrap"
            >
              Upload Document
            </button>
          </div>
        </div>
      </div>

      {/* Documents Data Table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Verified Document Records ({docList.length})
          </h3>
          <span className="text-xs font-mono text-slate-400">All records cryptographically signed with SHA-256</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 uppercase font-semibold text-[11px]">
              <tr>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date Uploaded</th>
                <th className="py-3 px-4">File Size</th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {docList.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-emerald-900 dark:text-emerald-400 shrink-0" />
                      <div>
                        <span>{doc.title}</span>
                        {doc.verificationDetails && (
                          <span className="block text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                            {doc.verificationDetails}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                      {doc.type}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                    {doc.uploadDate}
                  </td>

                  <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                    {doc.fileSize}
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border ${
                        doc.status === 'verified'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : doc.status === 'pending'
                          ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
                          : 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                      }`}
                    >
                      {doc.status === 'verified' && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                      {doc.status === 'pending' && <Clock className="h-3 w-3 text-amber-600" />}
                      {doc.status.toUpperCase()}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDownload(doc.title)}
                      className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium inline-flex items-center gap-1 text-[11px] transition-colors"
                      title="Download Verified File"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
