import React, { useEffect, useState } from 'react';
// Cat mascot images live in /images/. Vite bundles them via ES imports.
import catPurple from '../../images/mascot1.png';
import catBlue   from '../../images/mascot2.png';
import catRed    from '../../images/mascot3.png';
import catGreen  from '../../images/mascot4.png';

// 4 collectible "memory" cards, each driven by one of the cat mascots.
// Layout is a fanned arc; entrance curves in from off-screen; on hover the
// whole stack tightens toward the center.
const CARDS = [
  { id: 0, title: 'Memory #01', tag: 'Encrypted note', img: catBlue,   accent: '#22d3ee' },
  { id: 1, title: 'Memory #07', tag: 'Encrypted note', img: catGreen,  accent: '#34d399' },
  { id: 2, title: 'Memory #12', tag: 'Encrypted note', img: catPurple, accent: '#a78bfa' },
  { id: 3, title: 'Memory #19', tag: 'Encrypted note', img: catRed,    accent: '#f87171' },
];

export default function NFTCardStack() {
  // After the entrance animation finishes, switch to the "settled" mode where
  // the hover-tighten transition can take over (CSS animations and transitions
  // would otherwise fight on the same `transform` property).
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 1700); // matches longest delay + duration
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`stack3d ${entered ? 'entered' : ''}`} aria-hidden="true">
      {CARDS.map((c) => (
        <div key={c.id} className={`stack3d-slot stack3d-slot-${c.id}`}>
          <div className="stack3d-card" style={{ '--accent': c.accent, '--cat-img': `url(${c.img})` }}>
            <div className="stack3d-img" />
            <div className="stack3d-meta">
              <div className="stack3d-title">{c.title}</div>
              <div className="stack3d-tag"><span className="lock">🔒</span> {c.tag}</div>
            </div>
            <div className="stack3d-shine" />
          </div>
        </div>
      ))}
    </div>
  );
}
