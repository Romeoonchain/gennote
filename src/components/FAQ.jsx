import React, { useState } from 'react';
import useReveal from '../utils/useReveal.js';

const QUESTIONS = [
  {
    q: 'What is GenNotes?',
    a: 'GenNotes is a private, wallet-native notebook. Each note you write is sealed onchain under your wallet address. Readable only by the wallet that created it.',
  },
  {
    q: 'Who can read my notes?',
    a: 'Only the wallet that wrote them. Notes are scoped to your address. No other wallet, no operator, and no other GenNotes user can ever see what you saved.',
  },
  {
    q: 'Do I need an account or email?',
    a: 'No. Your wallet is your account. Connect with MetaMask, sign once, and your vault is ready. There is no signup, no password, no recovery email.',
  },
  {
    q: 'How much does it cost to save a note?',
    a: 'A flat 0.25 GEN per memory on GenLayer Bradbury testnet, plus a small network gas fee. Test mode is free and stores notes locally on your device.',
  },
  {
    q: 'Where do I get GEN tokens?',
    a: 'Free testnet GEN is available from the GenLayer faucet at testnet-faucet.genlayer.foundation. 100 GEN every 24 hours per wallet.',
  },
  {
    q: 'What happens if I lose access to my wallet?',
    a: 'Your notes are permanently bound to your wallet address. Without the keys to that address, the notes cannot be recovered. Back up your seed phrase carefully.',
  },
  {
    q: 'Can I attach images to notes?',
    a: 'Yes. Each note can include an optional NFT-style visual: an AI-generated character, an upload, or a preset. Images are stored alongside the note content.',
  },
  {
    q: 'Is GenNotes open source?',
    a: 'The smart contract is fully visible onchain at the deployed address. The frontend and contract source are available for inspection and audit.',
  },
];

function FAQItem({ q, a, isOpen, onToggle, index }) {
  return (
    <article className={`faq-item ${isOpen ? 'is-open' : ''}`}>
      <button
        className="faq-q"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-a-${index}`}
      >
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      <div
        id={`faq-a-${index}`}
        className="faq-a"
        role="region"
        hidden={!isOpen}
      >
        <p>{a}</p>
      </div>
    </article>
  );
}

export default function FAQ() {
  const [ref, revealed] = useReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      ref={ref}
      className={`section faq-section reveal ${revealed ? 'revealed' : ''}`}
    >
      <div className="section-head">
        <span className="tag">FAQ</span>
        <h2 className="section-h2">
          Common <span className="accent">questions</span>.
        </h2>
        <p className="section-sub">
          Everything you might wonder about wallet-native, private, onchain notes.
        </p>
      </div>

      <div className="faq-list">
        {QUESTIONS.map((item, i) => (
          <FAQItem
            key={i}
            index={i}
            q={item.q}
            a={item.a}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  );
}
