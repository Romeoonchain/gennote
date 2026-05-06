import React from 'react';
import useReveal from '../utils/useReveal.js';
import catPurple from '../../images/mascot1.png';
import catBlue   from '../../images/mascot2.png';
import catRed    from '../../images/mascot3.png';
import catGreen  from '../../images/mascot4.png';

const STEPS = [
  { n: '1', title: 'Connect your wallet',       body: 'MetaMask or any EVM wallet. We verify signatures, never ask for custody.' },
  { n: '2', title: 'Spin up a private vault',   body: 'Your vault is derived from your address. No email, no sign-up, no global feed.' },
  { n: '3', title: 'Write encrypted notes',     body: 'Plain thoughts become wallet-bound artifacts, stored onchain, readable only by you.' },
  { n: '4', title: 'Attach NFT-style identity', body: 'Optionally pair each memory with an AI-generated character, upload, or preset.' },
];

export default function HowItWorks({ onEnter, connected }) {
  const [ref, revealed] = useReveal();
  return (
    <section ref={ref} id="how" className={`section how reveal ${revealed ? 'revealed' : ''}`}>
      <div className="section-head">
        <span className="tag">The product</span>
        <h2 className="section-h2">
          A personal <span className="accent">onchain vault</span>, made simple.
        </h2>
        <p className="section-sub">
          Four steps, zero custody. GenNotes behaves like encrypted digital assets tied to your
          identity. Stored under your wallet, invisible to everyone else.
        </p>
      </div>

      <div className="how-layout">
        <ol className="how-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="step">
              <span className="step-n">{s.n}</span>
              <div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* embedded floating cards — feel like artifacts inside the feature zone */}
        <div className="how-cards" aria-hidden="true">
          <div className="float-card float-card-a">
            <div className="float-img cat" style={{ backgroundImage: `url(${catGreen})` }} />
            <div className="float-meta">
              <div className="float-title">Memory #04</div>
              <div className="muted small">🔒 Encrypted note</div>
            </div>
          </div>
          <div className="float-card float-card-b">
            <div className="float-img cat" style={{ backgroundImage: `url(${catRed})` }} />
            <div className="float-meta">
              <div className="float-title">Memory #11</div>
              <div className="muted small">🔒 Encrypted note</div>
            </div>
          </div>
          <div className="float-card float-card-c">
            <div className="float-img cat" style={{ backgroundImage: `url(${catPurple})` }} />
            <div className="float-meta">
              <div className="float-title">Memory #22</div>
              <div className="muted small">🔒 Encrypted note</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
