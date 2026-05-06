import { JsonRpcProvider } from 'ethers';

// GenLayer (and most testnets/L2s) don't have ENS deployed, so we resolve
// ENS names against Ethereum MAINNET and only use GenLayer for tx/state.
// This keeps the UX (vitalik.eth → 0x…) without changing the active chain.

const MAINNET_RPC = 'https://cloudflare-eth.com'; // free, CORS-enabled public RPC
let _mainnet;
function mainnet() {
  if (!_mainnet) _mainnet = new JsonRpcProvider(MAINNET_RPC, 1, { staticNetwork: true });
  return _mainnet;
}

const addrRx = /^0x[a-fA-F0-9]{40}$/;
const nameRx = /\.eth$/i;

// Cache so we don't hammer the RPC on every render
const nameCache = new Map();   // address -> name | null
const addrCache = new Map();   // name    -> address | null

export async function lookupAddress(address) {
  if (!address || !addrRx.test(address)) return null;
  const key = address.toLowerCase();
  if (nameCache.has(key)) return nameCache.get(key);
  try {
    const name = await mainnet().lookupAddress(address);
    nameCache.set(key, name);
    return name;
  } catch {
    nameCache.set(key, null);
    return null;
  }
}

export async function resolveName(name) {
  if (!name || !nameRx.test(name)) return null;
  const key = name.toLowerCase();
  if (addrCache.has(key)) return addrCache.get(key);
  try {
    const addr = await mainnet().resolveName(name);
    addrCache.set(key, addr);
    return addr;
  } catch {
    addrCache.set(key, null);
    return null;
  }
}

// Accepts either an ENS name or an address and returns a checksummed address.
// Returns null if it can't resolve.
export async function toAddress(input) {
  if (!input) return null;
  const v = input.trim();
  if (addrRx.test(v)) return v;
  if (nameRx.test(v)) return resolveName(v);
  return null;
}
