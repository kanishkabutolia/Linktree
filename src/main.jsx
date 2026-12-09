import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const email = 'kanishka.butolia@gmail.com';

const links = [
  { number: '01', label: 'Explore my work', href: 'https://portfolio-kanishkabutolia.netlify.app/' },
  { number: '02', label: 'Explore my Designs', href: 'https://www.behance.net/kanishkabutolia' },
  { number: '03', label: 'Work with me', href: 'https://portfolio-kanishkabutolia.netlify.app/#contact' },
  { number: '04', label: 'Resume', href: '/KANISHKABUTOLIA_RESUME.pdf', download: true },
];

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanishka-butolia-b43985260/', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/kanishkabutolia/', icon: 'instagram' },
  { label: 'GitHub', href: 'https://github.com/kanishkabutolia', icon: 'github' },
  { label: 'YouTube', href: 'https://www.youtube.com/@kanishkabutolia', icon: 'youtube' },
];

function SocialIcon({ name }) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    focusable: false,
  };

  if (name === 'linkedin') {
    return (
      <svg {...sharedProps} fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.37 4.28 5.45v6.3ZM5.34 7.42a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.03H3.56V8.98h3.56v11.47ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  }

  if (name === 'instagram') {
    return (
      <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === 'github') {
    return (
      <svg {...sharedProps} fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.53 1.97 3.17 1.99.18-.7.52-1.17.94-1.44-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.64 10.64 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps} fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.51 3.57 12 3.57 12 3.57s-7.51 0-9.38.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.87.5 9.38.5 9.38.5s7.51 0 9.38-.5a3 3 0 0 0 2.12-2.12A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.55 15.58V8.42L15.78 12l-6.23 3.58Z" />
    </svg>
  );
}

function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
        >
          <SocialIcon name={social.icon} />
        </a>
      ))}
    </div>
  );
}

function Intro({ mobile = false }) {
  return (
    <div className={`intro ${mobile ? 'mobile-intro' : 'desktop-intro'}`}>
      <h1>
        <span>HI,</span>
        <span>I'm Kanishka</span>
      </h1>
      <p className="tagline">
        Designing ideas. Building<br />
        experiences.
      </p>
      {!mobile && (
        <a className="email desktop-email" href={`mailto:${email}`}>
          <span className="mail-icon" aria-hidden="true">✉</span>
          {email}
        </a>
      )}
    </div>
  );
}

function Navigation() {
  return (
    <nav className="navigation" aria-label="Portfolio links">
      {links.map((link) => (
        <a
          className="nav-link"
          href={link.href}
          key={link.number}
          target={link.href.startsWith('http') ? '_blank' : undefined}
          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
          download={link.download ? 'KANISHKABUTOLIA_RESUME.pdf' : undefined}
        >
          <span className="number">{link.number}</span>
          <span>{link.label}</span>
          <span className="arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

function Footer({ responsive = false }) {
  return (
    <footer className={`footer ${responsive ? 'responsive-footer' : 'desktop-footer'}`}>
      {responsive && <SocialLinks className="tablet-social" />}
      {!responsive && <SocialLinks />}
      <p>© 2026 Kanishka Butolia</p>
    </footer>
  );
}

function App() {
  return (
    <main className="linktree">
      <section className="content-panel">
        <Intro />
        <Navigation />
        <Footer />
      </section>

      <section className="image-panel" aria-label="Profile photograph">
        <div className="image-overlay">
          <Intro mobile />
          <a className="email mobile-email" href={`mailto:${email}`}>
            <span className="mail-icon" aria-hidden="true">✉</span>
            {email}
          </a>
          <SocialLinks className="mobile-social" />
        </div>
      </section>

      <Footer responsive />
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);