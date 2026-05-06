import React from 'react';
import catBlue   from '../../images/mascot2.png';
import catGreen  from '../../images/mascot4.png';
import catPurple from '../../images/mascot1.png';
import catRed    from '../../images/mascot3.png';

// Visual-only preview of the vault shown BEFORE wallet connection. Cards are
// blurred / redacted so no real data is implied. A glass overlay invites the
// user to connect.
const SAMPLE = [
  { img: catBlue,   color: '#22d3ee', title: 'A thought worth keeping' },
  { img: catGreen,  color: '#34d399', title: 'Notes from the open road' },
  { img: catPurple, color: '#a78bfa', title: 'Trade idea, long horizon'  },
  { img: catRed,    color: '#f87171', title: 'Things only I should see' },
];

export default function VaultPreview({ onConnect, connecting }) {
  return (
    <div className="vault-preview">
      <div className="vp-grid" aria-hidden="true">
        {SAMPLE.map((s, i) => (
          <article key={i} className="vp-card">
            <div className="vp-img">
              <img src={s.img} alt="" />
            </div>
            <div className="vp-meta">
              <div className="vp-title">{s.title}</div>
              <div className="vp-redacted">
                <span /><span /><span /><span style={{ width: '60%' }} />
              </div>
            </div>
            <div className="vp-lock">🔒</div>
          </article>
        ))}
      </div>

      <div className="vp-overlay">
        <div className="vp-overlay-inner">
          <div className="vp-overlay-icon">🔐</div>
          <h3 className="vp-overlay-title">Your vault is sealed</h3>
          <p className="vp-overlay-sub">
            Connect a wallet to unlock a private space tied only to your address.
            No one else, not us, not other users, can ever see what's inside.
          </p>
          <button className="btn btn-primary btn-lg" onClick={onConnect} disabled={connecting}>
            {connecting ? 'Connecting…' : 'Connect Wallet to Unlock'}
          </button>
          <p className="vp-overlay-foot muted small">
            MetaMask · GenLayer Bradbury · No sign-up
          </p>
        </div>
      </div>
    </div>
  );
}
