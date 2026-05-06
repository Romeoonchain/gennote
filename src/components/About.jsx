import React from 'react';
import useReveal from '../utils/useReveal.js';

const PILLARS = [
  {
    title: 'Wallet-native',
    body: 'Your wallet is your identity. No email, no password, no account to recover. Just connect and write.',
  },
  {
    title: 'Encrypted by design',
    body: 'Notes are sealed under your address. No other wallet, app, or operator can read what you save.',
  },
  {
    title: 'Permanently yours',
    body: 'Each memory is anchored to GenLayer. As long as your wallet exists, your notes do too.',
  },
];

export default function About() {
  const [ref, revealed] = useReveal();
  return (
    <section
      id="about"
      ref={ref}
      className={`section about-section reveal ${revealed ? 'revealed' : ''}`}
    >
      <div className="section-head">
        <span className="tag">About</span>
        <h2 className="section-h2">
          A private layer for the <span className="accent">onchain self.</span>
        </h2>
        <p className="section-sub">
          GenNotes is a wallet-native private notes system built on GenLayer. Store encrypted
          personal notes tied to your wallet, with optional NFT-style visual attachments.
          Every note is fully private, permanently owned, and invisible to anyone except
          the connected wallet.
        </p>
      </div>

      <div className="about-pillars">
        {PILLARS.map((p) => (
          <article key={p.title} className="card about-pillar">
            <h3 className="about-pillar-title">{p.title}</h3>
            <p className="about-pillar-body">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
