import React from 'react';
import {
  ArrowDown, ArrowRight, BookOpen, BriefcaseBusiness, Check, GraduationCap,
  Network, School, TrendingUp,
} from 'lucide-react';
import { Brand } from '../common/Brand';
import './HomePage.css';

interface HomePageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

const roles = [
  {
    id: 'students',
    icon: GraduationCap,
    title: 'For students',
    description: 'Assess your skills, follow learning paths and discover internships and jobs.',
    features: ['Skill assessments and career guidance', 'Portfolios and application tracking'],
  },
  {
    id: 'faculty',
    icon: School,
    title: 'For faculty',
    description: 'Mentor students, review skill evidence and collaborate with institutions.',
    features: ['Mentorship and skill certification', 'Academic approvals and collaboration'],
  },
  {
    id: 'industry',
    icon: BriefcaseBusiness,
    title: 'For industry',
    description: 'Publish opportunities and connect with students building relevant skills.',
    features: ['Jobs, internships and industry projects', 'Applicant review and recruitment tracking'],
  },
];

function WorkspacePreview() {
  return (
    <div className="sb-home-preview" role="img" aria-label="Illustration showing the learning workspace, skill review and career opportunities">
      <div className="sb-home-orbit sb-home-orbit-outer" />
      <div className="sb-home-orbit sb-home-orbit-inner" />
      <div className="sb-home-mock">
        <div className="sb-home-mock-bar">
          <span className="sb-home-mock-mark"><GraduationCap size={18} strokeWidth={2} /></span>
          <span>SkillBridge</span>
          <span className="sb-home-mock-caption">Workspace preview</span>
        </div>
        <div className="sb-home-mock-content">
          <h2>Learning overview</h2>
          <p>Your skill development journey</p>
          <div className="sb-home-preview-chart">
            <svg viewBox="0 0 380 105" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="sb-home-chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#75ad8d" stopOpacity=".43" />
                  <stop offset="1" stopColor="#75ad8d" stopOpacity=".02" />
                </linearGradient>
              </defs>
              <path d="M0 28H380M0 54H380M0 80H380" stroke="#dce8dc" strokeWidth="1" />
              <path d="M0 88C32 81 43 75 66 76S99 63 123 65S156 47 179 50S217 33 244 36S277 25 302 25S341 18 380 7V105H0Z" fill="url(#sb-home-chart-fill)" />
              <path d="M0 88C32 81 43 75 66 76S99 63 123 65S156 47 179 50S217 33 244 36S277 25 302 25S341 18 380 7" fill="none" stroke="#367a55" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="sb-home-preview-row">
            <span className="sb-home-preview-icon"><BookOpen size={18} /></span>
            <div><strong>Web development</strong><div className="sb-home-preview-track"><span style={{ width: '72%' }} /></div></div>
          </div>
          <div className="sb-home-preview-row">
            <span className="sb-home-preview-icon"><Network size={18} /></span>
            <div><strong>Data fundamentals</strong><div className="sb-home-preview-track"><span style={{ width: '45%' }} /></div></div>
          </div>
        </div>
      </div>
      <div className="sb-home-preview-note sb-home-note-review">
        <span className="sb-home-preview-icon"><Check size={19} /></span><span>Faculty skill review</span>
      </div>
      <div className="sb-home-preview-note sb-home-note-career">
        <span className="sb-home-preview-icon"><TrendingUp size={19} /></span><span>Career opportunities</span>
      </div>
    </div>
  );
}

export default function HomePage({ onGetStarted, onSignIn }: HomePageProps) {
  return (
    <div className="sb-public sb-home" id="top">
      <header className="sb-home-header">
        <div className="sb-home-container sb-home-nav">
          <Brand />
          <nav className="sb-home-links" aria-label="Main navigation">
            <a href="#collaboration"><Network size={18} strokeWidth={1.8} aria-hidden="true" /> Collaboration</a>
          </nav>
          <button type="button" className="sb-home-signin" onClick={onSignIn}>Sign in <ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </header>

      <main>
        <section className="sb-home-hero" aria-labelledby="hero-title">
          <div className="sb-home-container sb-home-hero-grid">
            <div className="sb-home-hero-copy">
              <p className="sb-home-eyebrow"><span aria-hidden="true" /> Learning &amp; career platform</p>
              <h1 id="hero-title">Build the skills for <span>your next career.</span></h1>
              <p className="sb-home-lead">Learn with purpose, connect with mentors and discover career opportunities. SkillBridge brings students, educators and employers together.</p>
              <div className="sb-home-actions">
                <button type="button" className="sb-button sb-button-primary" onClick={onGetStarted}>Get started <ArrowRight size={19} aria-hidden="true" /></button>
                <a className="sb-button sb-home-secondary" href="#collaboration">Explore collaboration <ArrowDown size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <WorkspacePreview />
          </div>
        </section>

        <section className="sb-home-roles" id="collaboration" aria-labelledby="roles-title">
          <div className="sb-home-container">
            <header className="sb-home-section-heading">
              <h2 id="roles-title">A place for everyone to grow.</h2>
              <p>One connected platform for students, faculty and industry.</p>
            </header>
            <div className="sb-home-role-grid">
              {roles.map(({ id, icon: Icon, title, description, features }) => (
                <article className={'sb-home-role sb-home-role-' + id} id={id} key={id}>
                  <span className="sb-home-role-icon" aria-hidden="true"><Icon size={25} strokeWidth={1.8} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>{features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" /> {feature}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="sb-home-role-action"><button type="button" className="sb-button sb-button-primary" onClick={onGetStarted}>Join the platform <ArrowRight size={18} aria-hidden="true" /></button></div>
          </div>
        </section>
      </main>

      <footer className="sb-home-footer">
        <div className="sb-home-container sb-home-footer-inner">
          <Brand />
          <p>Learning, mentorship and career opportunities.</p>
          <button type="button" className="sb-home-footer-link" onClick={onSignIn}>Sign in <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </footer>
    </div>
  );
}
