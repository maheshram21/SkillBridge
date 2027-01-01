import React from 'react';
import { CheckCircle2, Copy, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CertificationItem } from '../../types';

export const CredentialVerificationDrawer: React.FC<{
  credential: CertificationItem;
  studentName: string;
  onClose: () => void;
}> = ({
  credential: cred,
  studentName: name,
  onClose: close,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35" role="presentation" onMouseDown={close}>
      <aside
        className="h-full w-full max-w-md overflow-y-auto border-l border-[#DEDED5] bg-[#F6F6F2] p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-drawer-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E2DA] pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 id="credential-drawer-title" className="text-sm font-bold text-[#171717]">Verified credential</h2>
          </div>
          <button type="button" onClick={close} aria-label="Close credential drawer" className="rounded p-1 text-[#737373] hover:bg-[#ECECE5] hover:text-[#171717]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Issuer signature verified
            </div>
            <h3 className="mt-3 text-lg font-bold text-[#171717]">{cred.name}</h3>
            <p className="mt-1 text-xs text-[#525252]">Issued to {name} by {cred.issuer}</p>
          </div>

          <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-5 rounded-lg border border-[#E2E2DA] bg-white p-4">
            <div className="grid aspect-square grid-cols-7 gap-0.5 bg-white p-1" aria-label="Credential QR code placeholder">
              {Array.from({ length: 49 }, (_, n) => (
                <span key={n} className={(n * 13 + 7) % 5 < 2 ? 'bg-[#171717]' : 'bg-white'} />
              ))}
            </div>
            <div className="space-y-3 text-xs">
              <div><span className="block text-[10px] uppercase text-[#737373]">Credential ID</span><span className="font-mono text-[#171717]">{cred.credentialId}</span></div>
              <div><span className="block text-[10px] uppercase text-[#737373]">Issued</span><span className="text-[#171717]">{cred.issueDate}</span></div>
              <div><span className="block text-[10px] uppercase text-[#737373]">Status</span><span className="font-semibold text-emerald-700">{cred.status}</span></div>
            </div>
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={() => navigator.clipboard?.writeText(cred.credentialId)} className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#DEDED5] bg-white px-3 py-2 text-xs font-semibold text-[#525252] hover:bg-[#ECECE5]">
              <Copy className="h-3.5 w-3.5" /> Copy ID
            </button>
            <button
              type="button"
              onClick={() => window.open(`https://verify.skillbridge.gov.in/credential/${encodeURIComponent(cred.credentialId)}`, '_blank', 'noopener,noreferrer')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open verification
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};