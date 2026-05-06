import React, { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WhyPrivacy from './components/WhyPrivacy.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import About from './components/About.jsx';
import FAQ from './components/FAQ.jsx';
import LogoCarousel from './components/LogoCarousel.jsx';
import VaultPreview from './components/VaultPreview.jsx';
import VaultPage from './components/VaultPage.jsx';
import NoteModal from './components/NoteModal.jsx';
import ConnectCTA from './components/ConnectCTA.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import useReveal from './utils/useReveal.js';
import { connectWallet } from './utils/wallet.js';
import { encodeNote, decodeNote } from './utils/noteCodec.js';
import { isOnchainMode, loadNotes, saveNote } from './utils/storage.js';
import { NOTE_FEE_GEN } from './contract/contract.js';

export default function App() {
  // ===== wallet state =====
  const [address, setAddress] = useState(null);
  const [signer, setSigner] = useState(null);
  const [provider, setProvider] = useState(null);
  const [connecting, setConnecting] = useState(false);

  // ===== vault state (always per-address) =====
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [newNoteId, setNewNoteId] = useState(null); // for entry pulse on freshly added notes

  // ===== ui state =====
  const [modal, setModal] = useState(null);
  const [savingNote, setSavingNote] = useState(false);
  const [toast, setToast] = useState(null);

  // Track current address in a ref so async callbacks never use a stale value
  // (this is the safety net that keeps any other wallet's data from leaking in).
  const currentAddressRef = useRef(null);
  useEffect(() => { currentAddressRef.current = address; }, [address]);

  const onchain = isOnchainMode();
  const isAuth = !!address;

  const showToast = useCallback((message, type = 'info', ms = 3500) => {
    setToast({ message, type });
    if (ms) setTimeout(() => setToast(null), ms);
  }, []);

  // ===== connect / disconnect =====
  const handleConnect = useCallback(async () => {
    if (connecting) return;
    setConnecting(true);
    try {
      const r = await connectWallet();
      setProvider(r.provider);
      setSigner(r.signer);
      setAddress(r.address);
      // Smoothly scroll to top so the page transition into the vault feels intentional.
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      showToast(err?.message || 'Could not connect wallet', 'error');
    } finally {
      setConnecting(false);
    }
  }, [connecting, showToast]);

  const handleDisconnect = useCallback(() => {
    // We can't force MetaMask to forget us, but inside the app this fully
    // returns the user to guest mode and wipes any in-memory note data.
    setAddress(null);
    setSigner(null);
    setProvider(null);
    setNotes([]);
    setModal(null);
    setNewNoteId(null);
    showToast('Vault locked.', 'info', 2000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showToast]);

  // ===== notes =====
  // Strict per-address load. Anything received for a stale address is dropped.
  const refreshNotes = useCallback(async (preserveLoadingFlag = false) => {
    const addr = currentAddressRef.current;
    if (!addr) { setNotes([]); return; }
    if (!preserveLoadingFlag) setLoadingNotes(true);
    try {
      const raw = await loadNotes({ provider, address: addr });
      // If the user disconnected or switched while we were awaiting, abort.
      if (currentAddressRef.current !== addr) return;
      const decoded = raw.map((n, i) => ({
        id: i,
        ...decodeNote(n.content),
        timestamp: n.timestamp,
      }));
      decoded.sort((a, b) => b.timestamp - a.timestamp);
      setNotes(decoded);
    } catch (err) {
      console.error(err);
      if (currentAddressRef.current === addr) setNotes([]);
    } finally {
      if (currentAddressRef.current === addr) setLoadingNotes(false);
    }
  }, [provider]);

  useEffect(() => { refreshNotes(); }, [refreshNotes, address]);

  // ===== MetaMask account / chain change wiring =====
  useEffect(() => {
    if (!window.ethereum) return;
    const onAccounts = (accs) => {
      const next = accs[0] ?? null;
      const prev = currentAddressRef.current;

      // Case 1: user fully disconnected from MetaMask side.
      if (!next) {
        setNotes([]); setModal(null); setNewNoteId(null);
        setAddress(null); setSigner(null); setProvider(null);
        return;
      }

      // Case 2: initial connect (we had no address yet). handleConnect is
      // driving state — do NOT reload, do NOT touch state here, otherwise we
      // race with handleConnect and bounce the user back to guest mode.
      if (!prev) return;

      // Case 3: real account switch while already connected — wipe and reload
      // so ethers' signer rebinds cleanly to the new account.
      if (next.toLowerCase() !== prev.toLowerCase()) {
        setNotes([]); setModal(null); setNewNoteId(null);
        window.location.reload();
      }
    };
    const onChain = () => {
      // Only reload if we're already connected; otherwise just ignore.
      if (currentAddressRef.current) window.location.reload();
    };
    window.ethereum.on?.('accountsChanged', onAccounts);
    window.ethereum.on?.('chainChanged', onChain);
    return () => {
      window.ethereum.removeListener?.('accountsChanged', onAccounts);
      window.ethereum.removeListener?.('chainChanged', onChain);
    };
  }, []);

  const openNewNote = () => (address ? setModal({ mode: 'create' }) : handleConnect());
  const openNote = (note) => setModal({ mode: 'view', note });

  const handleSave = useCallback(async (payload) => {
    const addr = currentAddressRef.current;
    if (!addr) { showToast('Connect a wallet first', 'error'); return; }
    setSavingNote(true);
    try {
      const content = encodeNote(payload);
      await saveNote({
        signer,
        address: addr,
        content,
        onPending: (hash) =>
          showToast(
            `Sealing your memory · ${NOTE_FEE_GEN} GEN${hash ? ` · ${hash.slice(0, 10)}…` : ''}`,
            'info',
            0
          ),
        onConfirmed: () =>
          showToast(
            onchain ? `Memory sealed on-chain ✓ · ${NOTE_FEE_GEN} GEN debited` : 'Memory saved ✓',
            'success'
          ),
      });
      setModal(null);
      await refreshNotes();
      // Trigger entry pulse on the newly added note (it's the most recent → id 0 after sort).
      setNewNoteId(0);
      setTimeout(() => setNewNoteId(null), 1600);
    } catch (err) {
      console.error(err);
      showToast(err?.shortMessage || err?.message || 'Could not save note', 'error');
    } finally {
      setSavingNote(false);
    }
  }, [signer, refreshNotes, showToast]);

  // ===== reveal hooks for guest sections =====
  const [vaultRevealRef, vaultRevealed] = useReveal();

  // ===== render: AUTH MODE =====
  if (isAuth) {
    return (
      <div className="app app-auth">
        <ScrollProgress />
        <Navbar
          address={address}
          onConnect={handleConnect}
          connecting={connecting}
          onDisconnect={handleDisconnect}
          mode="auth"
        />

        <main className="container vault-container">
          <VaultPage
            address={address}
            notes={notes}
            loading={loadingNotes}
            testMode={!onchain}
            newNoteId={newNoteId}
            onNew={openNewNote}
            onOpen={openNote}
            onDisconnect={handleDisconnect}
          />
        </main>

        {modal && (
          <NoteModal
            mode={modal.mode}
            note={modal.note}
            onClose={() => setModal(null)}
            onSave={handleSave}
            saving={savingNote}
          />
        )}

        {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
      </div>
    );
  }

  // ===== render: GUEST MODE (homepage narrative) =====
  return (
    <div className="app app-guest">
      <ScrollProgress />
      <Navbar
        address={address}
        onConnect={handleConnect}
        connecting={connecting}
        mode="guest"
      />

      <main className="container">
        <Hero connected={false} onEnter={handleConnect} />
        <About />
        <WhyPrivacy />
        <HowItWorks connected={false} onEnter={handleConnect} />
        <LogoCarousel />

        <section
          id="vault"
          ref={vaultRevealRef}
          className={`section vault-section reveal ${vaultRevealed ? 'revealed' : ''}`}
        >
          <div className="section-head">
            <span className="tag">Your private vault</span>
            <h2 className="section-h2">A space only your wallet can see.</h2>
            <p className="section-sub">
              Until you connect, this is just a preview. Once unlocked, every memory you write
              here is bound to your address. Sealed, scoped, and yours.
            </p>
          </div>
          <VaultPreview onConnect={handleConnect} connecting={connecting} />
        </section>

        <FAQ />

        <ConnectCTA onConnect={handleConnect} connecting={connecting} connected={false} />

        <footer className="footer">
          GenNotes · Built on GenLayer · {new Date().getFullYear()} · by{' '}
          <a
            href="https://x.com/Romeo_Onchain"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Romeo
          </a>
        </footer>
      </main>

      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}
