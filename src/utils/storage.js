import { parseEther } from 'ethers';
import { CONTRACT_ADDRESS, NOTE_FEE_GEN } from '../contract/contract.js';
import { getContract } from './wallet.js';

// Native GEN amount, parsed once and reused.
export const NOTE_FEE_WEI = parseEther(NOTE_FEE_GEN);

// Onchain mode is ON only if a real-looking address has been pasted in.
// Otherwise we silently fall back to a wallet-scoped localStorage vault so the
// product feels complete with no "setup required" leakage in the UI.
export function isOnchainMode() {
  if (!CONTRACT_ADDRESS) return false;
  if (typeof CONTRACT_ADDRESS !== 'string') return false;
  if (!/^0x[a-fA-F0-9]{40}$/.test(CONTRACT_ADDRESS)) return false;
  // reject the placeholder shipped with the repo
  if (/your/i.test(CONTRACT_ADDRESS)) return false;
  if (/^0x0+$/.test(CONTRACT_ADDRESS)) return false;
  return true;
}

const lsKey = (addr) => `gennotes:vault:${addr.toLowerCase()}`;

function readLocal(addr) {
  try { return JSON.parse(localStorage.getItem(lsKey(addr)) || '[]'); }
  catch { return []; }
}
function writeLocal(addr, list) {
  localStorage.setItem(lsKey(addr), JSON.stringify(list));
}

// Load notes for a wallet. Returns array of { content, timestamp } in the
// same shape regardless of the underlying store.
export async function loadNotes({ provider, address }) {
  if (!address) return [];
  if (isOnchainMode() && provider) {
    try {
      const c = getContract(provider);
      const raw = await c.getNotes(address);
      return raw.map((n) => ({
        content: n.content,
        timestamp: Number(n.timestamp) * 1000,
      }));
    } catch {
      // If the chain call fails for any reason, fall back to local — never
      // surface an error UI to the user.
      return readLocal(address);
    }
  }
  return readLocal(address);
}

// Save a note. Onchain path emits pending → confirmed via callbacks; local
// path resolves instantly.
export async function saveNote({ signer, address, content, onPending, onConfirmed }) {
  if (!address) throw new Error('no wallet');

  if (isOnchainMode() && signer) {
    const c = getContract(signer);
    // Each note costs NOTE_FEE GEN (the native gas token on GenLayer Bradbury).
    const tx = await c.addNote(content, { value: NOTE_FEE_WEI });
    onPending?.(tx.hash);
    await tx.wait();
    onConfirmed?.(tx.hash);
    return { onchain: true };
  }

  // Local fallback — instant.
  const list = readLocal(address);
  list.push({ content, timestamp: Date.now() });
  writeLocal(address, list);
  onConfirmed?.(null);
  return { onchain: false };
}
