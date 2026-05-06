import React from 'react';
import NoteCard from './NoteCard.jsx';
import useEns from '../utils/useEns.js';
import { NOTE_FEE_GEN } from '../contract/contract.js';

const short = (a) => (a ? `${a.slice(0, 6)}…${a.slice(-4)}` : '');

// Dedicated authenticated workspace. Renders ONLY when a wallet is connected.
// Notes are strictly the ones returned for this wallet — App.jsx never passes
// any other address's data here.
export default function VaultPage({
  address,
  notes,
  loading,
  testMode,
  onNew,
  onOpen,
  onDisconnect,
  newNoteId, // when set, the matching NoteCard plays an entry pulse
}) {
  const ens = useEns(address);
  const total = notes.length;
  // Total GEN this wallet has spent sealing memories on-chain (test mode = 0).
  const spent = testMode ? 0 : (total * Number(NOTE_FEE_GEN));

  return (
    <div className="vault-page">
      {/* welcome strip */}
      <header className="vault-hero">
        <div className="vault-hero-bg" aria-hidden="true" />
        <div className="vault-hero-inner">
          <div>
            <span className="tag">Authenticated · Wallet-bound</span>
            <h1 className="vault-hero-title">
              Welcome back,{' '}
              <span className="accent">
                {ens || short(address)}
              </span>.
            </h1>
            <p className="vault-hero-sub">
              This space is yours alone. Every memory below is sealed under your wallet.
              No one else, on any other address, can ever read it.
            </p>
            <div className="vault-hero-stats">
              <div>
                <strong>{total}</strong>
                <span>{total === 1 ? 'memory' : 'memories'} sealed</span>
              </div>
              <div className="proof-sep" />
              <div>
                <strong>{testMode ? 'Local' : 'Onchain'}</strong>
                <span>{testMode ? 'private to this device' : 'GenLayer Bradbury'}</span>
              </div>
              <div className="proof-sep" />
              <div>
                <strong>{spent.toFixed(1)} GEN</strong>
                <span>spent sealing</span>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-lg vault-hero-cta" onClick={onNew}>
            + New memory
          </button>
        </div>
      </header>

      {/* notes grid + states */}
      <section className="vault-body">
        <div className="vault-body-head">
          <h2 className="vault-body-title">Your memories</h2>
          {testMode && (
            <span className="test-badge" title="Stored locally on this device until contract is live">
              Test mode
            </span>
          )}
        </div>

        {loading ? (
          <div className="vault-state vault-state-loading">
            <div className="loader-ring" aria-hidden="true" />
            <div>Unlocking your vault…</div>
          </div>
        ) : total === 0 ? (
          <div className="vault-state vault-state-empty card">
            <div className="vault-empty-icon" aria-hidden="true">📝</div>
            <h3>This vault is yours, and empty.</h3>
            <p className="muted small">
              Write your first memory. Once sealed, it's bound to your wallet forever.
            </p>
            <button className="btn btn-primary" onClick={onNew}>+ Write first memory</button>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((n) => (
              <div
                key={`${address}-${n.timestamp}-${n.id}`}
                className={`note-anim ${newNoteId === n.id ? 'note-fresh' : ''}`}
              >
                <NoteCard note={n} onOpen={() => onOpen(n)} />
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="vault-foot">
        <a
          className="btn-ghost-link"
          href="https://testnet-faucet.genlayer.foundation/"
          target="_blank"
          rel="noopener noreferrer"
          title="Claim free GEN tokens on the GenLayer testnet"
        >
          Need GEN? Get testnet tokens ↗
        </a>
        <button className="btn-ghost-link" onClick={onDisconnect} title="Lock vault and return to home">
          Lock & disconnect →
        </button>
      </footer>
    </div>
  );
}
