import { BrowserProvider, Contract } from 'ethers';
import { GENLAYER_NETWORK, toHexChainId } from './network.js';
import { CONTRACT_ABI, CONTRACT_ADDRESS } from '../contract/contract.js';

// Detect a mobile device that likely doesn't have a wallet extension.
// (MetaMask Mobile's in-app browser DOES inject window.ethereum, so users
// who already opened the dApp inside it bypass this check entirely.)
export function isMobile() {
  if (typeof navigator === 'undefined') return false;
  return /android|iphone|ipad|ipod|opera mini|iemobile|mobile/i.test(navigator.userAgent);
}

// Build the MetaMask deep link that re-opens the current site inside the
// MetaMask in-app browser. Once the user is in that browser, window.ethereum
// is injected and our normal connectWallet() path works.
function metaMaskDeepLink() {
  const { host, pathname, search } = window.location;
  // metamask.app.link expects host+path WITHOUT scheme.
  return `https://metamask.app.link/dapp/${host}${pathname}${search}`;
}

// On mobile with no injected wallet, jump into MetaMask's in-app browser.
// Returns true if a redirect was triggered (so the caller can stop).
export function openInMetaMaskMobile() {
  if (typeof window === 'undefined') return false;
  window.location.href = metaMaskDeepLink();
  return true;
}

// Ask MetaMask to switch to GenLayer; add it first if unknown.
export async function ensureGenLayerNetwork() {
  if (!window.ethereum) throw new Error('MetaMask not found');
  const hexId = toHexChainId(GENLAYER_NETWORK.chainId);

  // Already on the right chain? nothing to do.
  try {
    const current = await window.ethereum.request({ method: 'eth_chainId' });
    if (current && current.toLowerCase() === hexId.toLowerCase()) return;
  } catch { /* ignore */ }

  const addChain = () => window.ethereum.request({
    method: 'wallet_addEthereumChain',
    params: [{
      chainId: hexId,
      chainName: GENLAYER_NETWORK.name,
      rpcUrls: [GENLAYER_NETWORK.rpcUrl],
      nativeCurrency: { name: GENLAYER_NETWORK.currencySymbol, symbol: GENLAYER_NETWORK.currencySymbol, decimals: 18 },
      blockExplorerUrls: GENLAYER_NETWORK.blockExplorer ? [GENLAYER_NETWORK.blockExplorer] : [],
    }],
  });

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: hexId }],
    });
  } catch (err) {
    // 4902 = chain not added. Some wallets return -32603 or a generic error instead.
    const msg = String(err?.message || '');
    const notAdded =
      err?.code === 4902 ||
      err?.code === -32603 ||
      msg.includes('Unrecognized') ||
      msg.includes('not added');
    if (notAdded) {
      await addChain();
    } else {
      throw err;
    }
  }
}

// Connect to MetaMask and return { provider, signer, address }
export async function connectWallet() {
  if (!window.ethereum) {
    // On a mobile device with no injected wallet, hand the user off to the
    // MetaMask app, which re-opens this URL inside its in-app browser where
    // window.ethereum IS available.
    if (isMobile()) {
      openInMetaMaskMobile();
      // Re-throw a friendly message in case redirection is blocked.
      throw new Error('Opening MetaMask… If nothing happens, install MetaMask from your app store and try again.');
    }
    throw new Error('MetaMask not found. Install it from https://metamask.io and reload.');
  }
  // 1) Ask for account access FIRST — required before any chain operation.
  console.log('[gennotes] requesting accounts…');
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  console.log('[gennotes] accounts returned:', accounts);
  if (!accounts?.length) throw new Error('No account returned from wallet');

  // 2) Try to switch to GenLayer testnet. On mobile MetaMask this call is
  //    flaky and sometimes throws even when the chain is fine. Treat any
  //    failure here as non-fatal — the user is still connected; we'll
  //    re-attempt the switch the next time they try to save a note.
  try {
    await ensureGenLayerNetwork();
    console.log('[gennotes] on GenLayer Bradbury');
  } catch (err) {
    console.warn('[gennotes] network switch failed (non-fatal):', err);
  }

  // 3) Build the provider + signer. getSigner can throw on some mobile
  //    wallets even after eth_requestAccounts succeeded, so we tolerate that
  //    and let the user proceed without a signer — reads still work.
  const provider = new BrowserProvider(window.ethereum);
  let signer = null;
  try {
    signer = await provider.getSigner();
  } catch (err) {
    console.warn('[gennotes] getSigner failed (non-fatal):', err);
  }
  return { provider, signer, address: accounts[0] };
}

// Build a contract instance bound to a signer (write) or provider (read)
export function getContract(signerOrProvider) {
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
}
