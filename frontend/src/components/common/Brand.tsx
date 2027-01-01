import React from 'react';
import { GraduationCap } from 'lucide-react';
import './public.css';

export function Brand({ onHome }: { onHome?: () => void }) {
  const content = (
    <>
      <span className="sb-brand-mark" aria-hidden="true"><GraduationCap size={25} strokeWidth={2.1} /></span>
      <span className="sb-brand-name">Skill<span>Bridge</span></span>
    </>
  );
  return onHome
    ? <button type="button" className="sb-brand" onClick={onHome} aria-label="SkillBridge home">{content}</button>
    : <a className="sb-brand" href="#top" aria-label="SkillBridge home">{content}</a>;
}

