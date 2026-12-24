import { ArrowRight, CalendarDays, Code2, Github, HeartPulse, UserRound, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/Brand';

const features = [
  { icon: CalendarDays, title: 'Appointments', description: 'Book a visit, review its status, and manage appointments from either account.' },
  { icon: UserRound, title: 'Patient and doctor access', description: 'Separate workspaces, role-based permissions, and authenticated REST endpoints.' },
  { icon: HeartPulse, title: 'Assistant prototype', description: 'Try the symptom-checker interface with a fictional scenario and a local demo response.' },
];

export default function Landing() {
  return (
    <div className="landing">
      <header className="public-header">
        <div className="public-container public-nav">
          <Brand />
          <nav aria-label="Main navigation" className="flex items-center gap-5">
            <a className="nav-source" href="https://github.com/RJMTaef/healthcare-assistant-platform" target="_blank" rel="noreferrer"><Github size={17} /> Source code</a>
            <Link className="link-button link-button-primary" to="/login">Sign in <ArrowRight size={16} /></Link>
          </nav>
        </div>
      </header>
      <main className="public-container">
        <section className="landing-hero">
          <div className="hero-copy">
            <p className="eyebrow">Full-stack student project</p>
            <h1>Healthcare management,<br className="hidden xl:block" /> made simpler.</h1>
            <p className="hero-description">A working web application for managing appointments and coordinating patient and doctor workflows. Built with React, TypeScript, Express and PostgreSQL.</p>
            <Link to="/login" className="link-button link-button-primary hero-cta">Explore the demo <ArrowRight size={19} /></Link>
            <p className="hero-note">No real personal or medical information is needed.</p>
          </div>
          <aside className="role-panel" aria-label="Choose a demo workspace">
            <div className="role-panel-heading">
              <span className="status-dot" />
              <span>Interactive demo</span>
            </div>
            <h2>Choose a workspace</h2>
            <p>Both accounts are ready to use.</p>
            <Link to="/login?role=patient" className="role-option">
              <span className="role-icon"><UserRound size={22} /></span>
              <span><strong>Patient</strong><small>Book and track appointments</small></span>
              <ArrowRight size={19} className="role-arrow"/>
            </Link>
            <Link to="/login?role=doctor" className="role-option">
              <span className="role-icon"><Stethoscope size={22} /></span>
              <span><strong>Doctor</strong><small>Review your patient schedule</small></span>
              <ArrowRight size={19} className="role-arrow"/>
            </Link>
            <div className="role-panel-footer">Fictional accounts · Shared demo database</div>
          </aside>
        </section>
        <section className="landing-features" aria-labelledby="features-title">
          <div className="feature-heading">
            <h2 id="features-title">What you can try</h2>
            <p>Core workflows implemented in the application.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="feature" key={title}>
                <span className="feature-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="technical-strip" aria-label="Technical stack">
          <div><Code2 size={22} /><strong>Under the hood</strong></div>
          <p>React · TypeScript · Express.js · PostgreSQL · Docker</p>
          <a href="https://github.com/RJMTaef/healthcare-assistant-platform" target="_blank" rel="noreferrer">View repository <ArrowRight size={15} /></a>
        </section>
      </main>
      <footer className="public-footer"><div className="public-container flex flex-wrap items-center justify-between gap-4">
        <Brand />
        <p>Educational prototype. Not intended for clinical use.</p>
      </div></footer>
    </div>
  );
}