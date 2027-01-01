import React, { useEffect, useState } from 'react';

const events = [
  'Rahul K. completed the Node.js competency assessment',
  'NITK created a new AI/ML Operations pathway',
  'Ministry of Skill Development synced 1,200 certification logs',
  'Ananya P. earned the AWS Developer industry credential',
];

export const ActivityFeed: React.FC = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setIdx((n) => (n + 1) % events.length);
    }, 3500);

    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#E2E2DA] bg-[#FFFFFF] px-4 py-3 text-xs">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[#737373]">LIVE ACTIVITY</span>
      <span key={idx} className="truncate font-medium text-slate-200 animate-in fade-in duration-300">
        {events[idx]}
      </span>
    </div>
  );
};