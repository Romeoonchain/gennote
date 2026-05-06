import React, { useState } from 'react';

export default function NoteEditor({ onSave, disabled, pending }) {
  const [text, setText] = useState('');

  const handleSave = async () => {
    if (!text.trim()) return;
    const ok = await onSave(text.trim());
    if (ok) setText(''); // clear on success
  };

  return (
    <div className="glass card editor">
      <textarea
        className="textarea"
        placeholder="Write a note to save on-chain…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled || pending}
        rows={4}
      />
      <div className="editor-row">
        <span className="hint">{text.length} chars</span>
        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={disabled || pending || !text.trim()}
        >
          {pending ? 'Saving…' : 'Save Note'}
        </button>
      </div>
    </div>
  );
}
