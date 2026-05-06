import React from 'react';

const fmt = (ts) => new Date(Number(ts) * 1000).toLocaleString();

export default function NotesList({ notes, loading }) {
  if (loading) {
    return <div className="glass card muted">Loading notes…</div>;
  }
  if (!notes || notes.length === 0) {
    return <div className="glass card muted">No notes yet. Write your first one above.</div>;
  }
  // Newest first
  const ordered = [...notes].sort((a, b) => Number(b.timestamp) - Number(a.timestamp));
  return (
    <div className="notes-grid">
      {ordered.map((n, i) => (
        <article key={i} className="glass card note">
          <p className="note-text">{n.content}</p>
          <time className="note-time">{fmt(n.timestamp)}</time>
        </article>
      ))}
    </div>
  );
}
