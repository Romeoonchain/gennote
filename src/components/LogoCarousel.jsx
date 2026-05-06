import React from 'react';
import useReveal from '../utils/useReveal.js';

// Official GenLayer ecosystem partners. Each entry has a short monogram used
// as a clean letter-mark logo so the section reads as institutional and
// brand-consistent without relying on outside logo files.
const PARTNERS = [
  { name: 'ZKsync',      mark: 'ZK', tag: 'L2' },
  { name: 'Caldera',     mark: 'CL', tag: 'Rollup' },
  { name: 'Radix',       mark: 'Rx', tag: 'L1' },
  { name: 'Autonomys',   mark: 'Au', tag: 'AI' },
  { name: 'Nansen',      mark: 'Nn', tag: 'Data' },
  { name: 'Etherisc',    mark: 'Et', tag: 'DeFi' },
  { name: 'PredX',       mark: 'PX', tag: 'AI' },
  { name: 'Provably',    mark: 'Pv', tag: 'Verif.' },
  { name: 'Peersyst',    mark: 'Ps', tag: 'Infra' },
  { name: 'Heurist',     mark: 'Hr', tag: 'AI' },
  { name: 'Atoma',       mark: 'At', tag: 'AI' },
  { name: 'Spheron',     mark: 'Sp', tag: 'Compute' },
  { name: 'Hyperbolic',  mark: 'Hb', tag: 'GPU' },
  { name: 'Chasm',       mark: 'Cm', tag: 'AI' },
  { name: 'Morpheus',    mark: 'Mo', tag: 'AI' },
  { name: 'DIA',         mark: 'DIA', tag: 'Oracle' },
  { name: 'io.net',      mark: 'io', tag: 'Compute' },
  { name: 'LibertAI',    mark: 'Li', tag: 'AI' },
  { name: 'Aleph Cloud', mark: 'Al', tag: 'Cloud' },
  { name: 'Comput3',     mark: 'C3', tag: 'Compute' },
];

function PartnerCard({ name, mark, tag }) {
  return (
    <div className="partner" title={`${name} · GenLayer ecosystem`}>
      <div className="partner-mark">
        <span>{mark}</span>
      </div>
      <div className="partner-meta">
        <div className="partner-name">{name}</div>
        <div className="partner-tag">{tag}</div>
      </div>
    </div>
  );
}

export default function LogoCarousel() {
  const [ref, revealed] = useReveal();
  // Duplicate the list so the marquee track loops seamlessly without a jump.
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <section ref={ref} id="ecosystem" className={`section partners-section reveal ${revealed ? 'revealed' : ''}`}>
      <div className="partners-head">
        <span className="tag">Ecosystem partners</span>
        <h2 className="partners-h2">Built on the GenLayer network</h2>
        <p className="partners-sub">
          GenNotes is part of a broader AI + blockchain ecosystem, composed of
          infrastructure, compute, data, and verification networks working in concert.
        </p>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {items.map((p, i) => (
            <PartnerCard key={`${p.name}-${i}`} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
