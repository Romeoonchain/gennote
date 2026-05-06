import React from 'react';
import NFTCardStack from './NFTCardStack.jsx';
import { useParallax } from '../utils/useScrollFx.js';

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero({ onEnter, connected }) {
  const leftRef = useParallax(0.04);
  const rightRef = useParallax(0.09);
  return (
    <section id="top" className="hero">
      <div className="hero-left" ref={leftRef}>
        <span className="tag">Private by design</span>
        <h1 className="hero-title">
          Your thoughts deserve <span className="accent">ownership.</span><br />
          Not <span style={{ color: 'var(--text-tertiary)' }}>exposure.</span>
        </h1>
        <p className="hero-sub">
          A wallet-native private notebook. Sealed onchain. Visible only to you.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary btn-lg" onClick={onEnter}>
            {connected ? 'Open my vault →' : 'Connect wallet →'}
          </button>
          <button className="btn btn-secondary" onClick={() => scrollTo('how')}>How it works</button>
        </div>
        <div className="hero-stats">
          <div><strong>12,000+</strong><span>onchain users</span></div>
          <div className="sep" />
          <div><strong>Private</strong><span>wallet-based storage</span></div>
          <div className="sep" />
          <div><strong>GenLayer</strong><span>testnet ready</span></div>
        </div>
      </div>

      <div className="hero-right" ref={rightRef}>
        <NFTCardStack />
      </div>
    </section>
  );
}
