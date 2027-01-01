import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { Brand } from '../common/Brand';

type RegistrationRole = 'student' | 'faculty';
export type AuthMode = 'signin' | 'register';
const industryContactEmails = ['Riyan@skillbridge.com', 'rehan@skillbridge.com'];

interface AuthPageProps {
  onHome: () => void;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onLogin?: (user: {
    id: string;
    name: string;
    email: string;
    role: RegistrationRole | 'industry' | 'academia' | 'admin';
  }) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onHome, onLogin, mode, onModeChange }) => {
  const isRegistering = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<RegistrationRole>('student');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
      const body = isRegistering ? { name, email, password, role } : { email, password };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      if (isRegistering) {
        setMessage('Account created successfully. You can now sign in.');
        onModeChange('signin');
        setPassword('');
      } else {
        setMessage('Login successful.');
        if (onLogin && data.user) onLogin(data.user);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sb-auth">
      <header className="sb-auth-header">
        <div className="sb-container"><Brand onHome={onHome} /></div>
      </header>
      <main className="sb-auth-content">
        <div className="sb-auth-shell">
          <section className="sb-auth-intro" aria-label="About SkillBridge">
            <h2>Your next step<br />starts <span>here.</span></h2>
            <p>Build your skills, connect with people and explore opportunities that move you forward.</p>
            <ul className="sb-auth-points">
              <li><CheckCircle2 size={20} aria-hidden="true" /> Learn with a career goal in mind</li>
              <li><CheckCircle2 size={20} aria-hidden="true" /> Connect students, faculty and industry</li>
              <li><CheckCircle2 size={20} aria-hidden="true" /> Keep your progress in one workspace</li>
            </ul>
          </section>
          <section className="sb-auth-card">
            <h1>{isRegistering ? 'Create your account' : 'Welcome back'}</h1>
            <p className="sb-auth-description">
              {isRegistering ? 'Choose the role that fits you and get started.' : 'Sign in to continue to your SkillBridge workspace.'}
            </p>

            <form onSubmit={handleSubmit} className="sb-auth-form">
              {isRegistering && (
                <div className="sb-auth-field">
                  <label htmlFor="account-name">Full name</label>
                  <div className="sb-auth-input-wrap">
                    <User size={17} aria-hidden="true" />
                    <input id="account-name" className="sb-auth-input" type="text" autoComplete="name"
                      value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" required />
                  </div>
                </div>
              )}
              <div className="sb-auth-field">
                <label htmlFor="account-email">Email address</label>
                <div className="sb-auth-input-wrap">
                  <Mail size={17} aria-hidden="true" />
                  <input id="account-email" className="sb-auth-input" type="email" autoComplete="email"
                    value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
                </div>
              </div>
              <div className="sb-auth-field">
                <label htmlFor="account-password">Password</label>
                <div className="sb-auth-input-wrap">
                  <Lock size={17} aria-hidden="true" />
                  <input id="account-password" className="sb-auth-input" type="password"
                    autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                    required minLength={isRegistering ? 10 : undefined} />
                </div>
              </div>

              {isRegistering && (
                <>
                  <div className="sb-auth-field">
                    <label htmlFor="account-role">Account type</label>
                    <select id="account-role" className="sb-auth-input" value={role}
                      onChange={e => setRole(e.target.value as RegistrationRole)}>
                      <option value="student">Student</option>
                      <option value="faculty">Faculty</option>
                    </select>
                  </div>
                  <p className="sb-auth-help">Use a password of at least 10 characters. Choose the account type that describes your role.</p>
                </>
              )}

              {message && <p role="status" className="sb-auth-message">{message}</p>}

              <button type="submit" className="sb-button sb-button-primary sb-auth-submit" disabled={loading}>
                {loading ? 'Please wait…' : isRegistering ? 'Create account' : 'Sign in'}
                {!loading && <ArrowRight size={18} aria-hidden="true" />}
              </button>
            </form>

            <div className="sb-auth-switch">
              {isRegistering ? 'Already have an account?' : 'New to SkillBridge?'}
              <button type="button" onClick={() => {
                onModeChange(isRegistering ? 'signin' : 'register');
                setPassword('');
                setMessage('');
              }}>
                {isRegistering ? 'Sign in' : 'Create an account'}
              </button>
            </div>
            {isRegistering && <aside className="sb-auth-industry">
              <strong>Representing an industry organization?</strong>
              <p>Industry accounts are created by the SkillBridge team after verification. Email us your organization name and work email to request an account.</p>
              <div className="sb-auth-industry-contacts">{industryContactEmails.map(email => <a key={email} href={'mailto:' + email}>{email}</a>)}</div>
            </aside>}
          </section>
        </div>
      </main>
    </div>
  );
};

