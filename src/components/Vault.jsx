import React from 'react';
import NoteCard from './NoteCard.jsx';
import useEns from '../utils/useEns.js';

const short = (a) => a ? `${a.slice(0, 6)}…${a.slice(-4)}` : '';

export default function Vault({ address, notes, loading, onNew, onOpen, testMode }) {
  const ens = useEns(address);
  return (
    <section className="vault">
      <header className="vault-head">
        <div>
          <div className="vault-title-row">
            <h2 className="section-title">My Vault</h2>
            {testMode && <span className="test-badge" title="Notes saved locally on this device">Test mode</span>}
          </div>
          <p className="muted small" title={address}>
            Wallet {ens ? <strong style={{ color: 'var(--brand)' }}>{ens}</strong> : short(address)} · {notes.length} {notes.length === 1 ? 'note' : 'notes'}
          </p>
        </div>
        <button className="btn btn-primary" onClick={onNew}>+ New note</button>
      </header>

      {loading ? (
        <div className="card muted center">Loading your vault…</div>
      ) : notes.length === 0 ? (
        <div className="card empty">
          <h3>Your vault is empty</h3>
          <p className="muted small">Create your first private note. Only your wallet will ever see it.</p>
          <button className="btn btn-primary" onClick={onNew}>+ Create first note</button>
        </div>
      ) : (
        <div className="vault-grid">
          {notes.map((n, i) => (
            <NoteCard key={i} note={n} onOpen={() => onOpen(n)} />
          ))}
        </div>
      )}
    </section>
  );
}
