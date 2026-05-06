import { useEffect, useState } from 'react';
import { lookupAddress } from './ens.js';

// Reverse-resolve a wallet address to an ENS name (via mainnet). Returns null
// while loading or if the address has no primary ENS.
export default function useEns(address) {
  const [name, setName] = useState(null);
  useEffect(() => {
    let cancelled = false;
    setName(null);
    if (!address) return;
    lookupAddress(address).then((n) => { if (!cancelled) setName(n); });
    return () => { cancelled = true; };
  }, [address]);
  return name;
}
