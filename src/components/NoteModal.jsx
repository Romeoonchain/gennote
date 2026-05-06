import React, { useEffect, useRef, useState } from 'react';
import { AI_STYLES, PRESETS, generateAiAvatar, fileToCompressedDataUrl } from '../utils/avatars.js';
import { formatLongDate } from '../utils/date.js';
import { NOTE_FEE_GEN } from '../contract/contract.js';
import { isOnchainMode } from '../utils/storage.js';

// Two modes:
//   - create: full form (title, body, image flow) + Save button
//   - view:   read-only expanded view of an existing note
export default function NoteModal({ mode, note, onClose, onSave, saving }) {
  const [title, setTitle]   = useState(note?.title ?? '');
  const [body, setBody]     = useState(note?.body ?? '');
  const [image, setImage]   = useState(note?.image ?? '');
  const [wantsImage, setWantsImage] = useState(null); // null | true | false
  const [tab, setTab] = useState('ai'); // 'ai' | 'upload' | 'preset'
  const [aiStyle, setAiStyle] = useState(AI_STYLES[0].id);
  const [err, setErr] = useState('');
  const fileRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const rollAi = () => {
    const { url } = generateAiAvatar(aiStyle);
    setImage(url);
  };

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const url = await fileToCompressedDataUrl(f);
      setImage(url);
    } catch (e) {
      setErr('Could not read image');
    }
  };

  const handleSave = async () => {
    setErr('');
    if (!body.trim()) { setErr('Note body cannot be empty'); return; }
    await onSave({ title: title.trim(), body: body.trim(), image });
  };

  const isView = mode === 'view';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        {isView ? (
          <>
            {image && <div className="modal-img" style={{ backgroundImage: `url(${image})` }} />}
            <h2 className="modal-title">{title || 'Untitled'}</h2>
            <p className="modal-body">{body}</p>
            <div className="modal-footer muted">
              <span className="badge">Private</span>
              <time dateTime={new Date(note.timestamp).toISOString()}>
                Saved {formatLongDate(note.timestamp)}
              </time>
            </div>
          </>
        ) : (
          <>
            <h2 className="modal-title">New private note</h2>
            <p className="muted small">Only your connected wallet will ever read this.</p>

            <input
              className="input"
              placeholder="Title (optional)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={saving}
            />
            <textarea
              className="textarea"
              placeholder="Write your note…"
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              disabled={saving}
            />

            {/* Image attach question */}
            {wantsImage === null && (
              <div className="attach-ask">
                <div className="attach-q">Attach a character image to this note?</div>
                <div className="attach-actions">
                  <button className="btn btn-secondary" onClick={() => { setWantsImage(false); setImage(''); }}>
                    No, text only
                  </button>
                  <button className="btn btn-primary" onClick={() => setWantsImage(true)}>
                    Yes, attach
                  </button>
                </div>
              </div>
            )}

            {wantsImage === true && (
              <div className="attach-panel">
                <div className="tabs">
                  <button className={`tab ${tab==='ai'?'active':''}`}      onClick={() => setTab('ai')}>AI character</button>
                  <button className={`tab ${tab==='upload'?'active':''}`} onClick={() => setTab('upload')}>Upload</button>
                  <button className={`tab ${tab==='preset'?'active':''}`} onClick={() => setTab('preset')}>Presets</button>
                  <button className="tab tab-clear" onClick={() => { setWantsImage(false); setImage(''); }}>Remove</button>
                </div>

                {tab === 'ai' && (
                  <div className="ai-row">
                    <select className="input" value={aiStyle} onChange={(e) => setAiStyle(e.target.value)}>
                      {AI_STYLES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    <button className="btn btn-secondary" onClick={rollAi}>Generate</button>
                  </div>
                )}

                {tab === 'upload' && (
                  <div className="upload-row">
                    <input ref={fileRef} type="file" accept="image/*" onChange={onFile} hidden />
                    <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>Choose file</button>
                    <span className="small muted">Auto-compressed to ~256px</span>
                  </div>
                )}

                {tab === 'preset' && (
                  <div className="preset-grid">
                    {PRESETS.map((url) => (
                      <button
                        key={url}
                        className={`preset ${image === url ? 'selected' : ''}`}
                        onClick={() => setImage(url)}
                        style={{ backgroundImage: `url(${url})` }}
                        aria-label="Pick preset"
                      />
                    ))}
                  </div>
                )}

                {image && (
                  <div className="preview-row">
                    <div className="preview-img" style={{ backgroundImage: `url(${image})` }} />
                    <div className="small muted">Attached</div>
                  </div>
                )}
              </div>
            )}

            {err && <div className="err">{err}</div>}

            <div className="fee-notice">
              <div className="fee-notice-icon">⛓</div>
              <div>
                <div className="fee-notice-title">
                  {isOnchainMode()
                    ? `Sealing this memory will debit ${NOTE_FEE_GEN} GEN`
                    : `Test mode. No GEN required`}
                </div>
                <div className="fee-notice-sub">
                  {isOnchainMode()
                    ? <>Plus a small network gas fee, paid in GEN on GenLayer Bradbury.{' '}
                        <a href="https://testnet-faucet.genlayer.foundation/" target="_blank" rel="noopener noreferrer" className="fee-notice-link">
                          Get GEN ↗
                        </a>
                      </>
                    : `Live, this would cost ${NOTE_FEE_GEN} GEN per memory.`}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={onClose} disabled={saving}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving || !body.trim()}>
                {saving
                  ? (isOnchainMode() ? 'Sealing on-chain…' : 'Saving…')
                  : (isOnchainMode() ? `Seal memory · ${NOTE_FEE_GEN} GEN` : 'Save memory')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
