import React from 'react';
import useReveal from '../utils/useReveal.js';
import reclaimCat from '../../images/reclaim.png';

export default function ConnectCTA({ onConnect, connecting, connected }) {
  const [ref, revealed] = useReveal();
  if (connected) return null;
  return (
    <section ref={ref} className={`section cta-section reveal ${revealed ? 'revealed' : ''}`}>
      <div className="cta-inner cta-split">
        <div className="cta-text">
          <span className="tag">Begin</span>
          <h2 className="cta-h2">
            Reclaim your <span className="accent">private layer</span>.
          </h2>
          <p className="cta-sub">
            Connect once. Your vault, your memories, your characters, all sealed under one address,
            forever yours.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-lg" onClick={onConnect} disabled={connecting}>
              {connecting ? 'Connecting…' : 'Connect & Open My Vault →'}
            </button>
          </div>
          <p className="muted small cta-foot">No emails. No accounts. Just your wallet.</p>
        </div>

        <div className="cta-art" aria-hidden="true">
          <img src={reclaimCat} alt="" className="cta-art-img" />
        </div>
      </div>
    </section>
  );
}
