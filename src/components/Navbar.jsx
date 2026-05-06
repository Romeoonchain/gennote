import React, { useEffect, useState } from 'react';
import WalletConnect from './WalletConnect.jsx';
import { useTheme } from '../utils/theme.js';

const ANCHORS = [
  { id: 'about',     label: 'About' },
  { id: 'how',       label: 'How it works' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'vault',     label: 'Vault' },
  { id: 'faq',       label: 'FAQ' },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar({ address, onConnect, connecting, onDisconnect, mode = 'guest' }) {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const isAuth = mode === 'auth';
  const { isDark, toggleTheme } = useTheme();

  // Highlight the link whose section is currently in view + add a subtle
  // backdrop when scrolled away from the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isAuth) return; // no scroll-spy in vault mode
    const sections = ANCHORS.map((a) => document.getElementById(a.id)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="brand-mark" />
        <span>GenNotes</span>
      </button>

      {!isAuth ? (
        <div className="nav-links">
          {ANCHORS.map((a) => (
            <button
              key={a.id}
              className={`nav-link ${active === a.id ? 'is-active' : ''}`}
              onClick={() => scrollTo(a.id)}
            >
              {a.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="nav-links nav-links-auth">
          <span className="nav-auth-tag">My Vault</span>
        </div>
      )}

      <div className="nav-right">
        <WalletConnect address={address} onConnect={onConnect} connecting={connecting} />
        {isAuth && (
          <button className="btn btn-ghost btn-sm hide-sm" onClick={onDisconnect} title="Lock vault">
            Disconnect
          </button>
        )}
        <button
          className={`theme-switch ${isDark ? 'is-dark' : 'is-light'}`}
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          role="switch"
          aria-checked={isDark}
        >
          <span className="theme-switch-track">
            <span className="theme-switch-thumb">{isDark ? '☾' : '☀'}</span>
          </span>
        </button>
      </div>
    </nav>
  );
}
