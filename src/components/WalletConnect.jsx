import React from 'react';
import useEns from '../utils/useEns.js';

// Small helper to show 0x1234...abcd
const short = (a) => a ? `${a.slice(0, 6)}...${a.slice(-4)}` : '';

export default function WalletConnect({ address, onConnect, connecting }) {
  const ens = useEns(address);
  if (address) {
    return (
      <div className="wallet-chip" title={address}>
        <span className="dot" />
        {ens || short(address)}
      </div>
    );
  }
  return (
    <button className="btn btn-primary" onClick={onConnect} disabled={connecting}>
      {connecting ? 'Connecting…' : 'Connect Wallet'}
    </button>
  );
}
