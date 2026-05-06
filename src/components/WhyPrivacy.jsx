import React from 'react';
import useReveal from '../utils/useReveal.js';

const POINTS = [
  { k: '01', title: 'Web3 is public by default',    body: 'Every swap, mint, and transfer lives on a public ledger, indexable forever by anyone with a block explorer.' },
  { k: '02', title: 'Wallet activity is visible',    body: 'Your address is a pseudonymous identity. Patterns, balances, and counterparties are all traceable.' },
  { k: '03', title: 'Most apps expose behavior',     body: 'Social feeds, marketplaces, and DeFi dashboards leak intent and preference to the entire network.' },
  { k: '04', title: 'GenNotes flips this model',     body: 'A private writable layer, scoped to your wallet. Public blockchain rails, personal surface area.' },
];

export default function WhyPrivacy() {
  const [ref, revealed] = useReveal();
  return (
    <section id="why" ref={ref} className={`section why reveal ${revealed ? 'revealed' : ''}`}>
      <div className="section-head">
        <span className="tag">Why it matters</span>
        <h2 className="section-h2">
          In a public chain world, your <span className="accent">thoughts</span> shouldn't be.
        </h2>
        <p className="section-sub">
          Every wallet interaction is traceable. GenNotes exists to give users a private space
          inside a public blockchain world, bringing confidentiality back to onchain life.
        </p>
      </div>

      <div className="why-grid">
        {POINTS.map((p) => (
          <article key={p.k} className="card card-hover why-card">
            <div className="why-k">{p.k}</div>
            <h3 className="why-title">{p.title}</h3>
            <p className="why-body">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
