import React from 'react';
import { formatRelative, formatLongDate } from '../utils/date.js';

export default function NoteCard({ note, onOpen }) {
  const { title, body, image, timestamp } = note;
  const preview = body.length > 140 ? body.slice(0, 140) + '…' : body;

  return (
    <article className="note-card" onClick={onOpen}>
      {image ? (
        <div className="note-img" style={{ backgroundImage: `url(${image})` }} />
      ) : (
        <div className="note-img note-img-empty">
          <span>🔒</span>
        </div>
      )}
      <div className="note-body">
        <div className="note-head">
          <h3 className="note-title">{title || 'Untitled'}</h3>
          <span className="badge">Private</span>
        </div>
        <p className="note-preview">{preview || '(empty)'}</p>
        <time className="note-time" dateTime={new Date(timestamp).toISOString()} title={formatLongDate(timestamp)}>
          Saved {formatRelative(timestamp)}
        </time>
      </div>
    </article>
  );
}
