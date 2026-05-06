// Encode / decode notes that live on-chain as a single `content` string.
// We store a JSON blob so we can add fields (image, title) without changing
// the Solidity contract. Legacy plain-text notes still render correctly.

const VERSION = 1;

export function encodeNote({ title = '', body = '', image = '' }) {
  return JSON.stringify({ v: VERSION, title, body, image });
}

export function decodeNote(raw) {
  // raw may be a string from the contract. If it parses as our JSON blob, use it.
  // Otherwise treat as a plain legacy note.
  if (typeof raw !== 'string') return { title: '', body: String(raw ?? ''), image: '' };
  const trimmed = raw.trim();
  if (trimmed.startsWith('{')) {
    try {
      const obj = JSON.parse(trimmed);
      if (obj && typeof obj === 'object' && obj.v) {
        return {
          title: String(obj.title ?? ''),
          body: String(obj.body ?? ''),
          image: String(obj.image ?? ''),
        };
      }
    } catch { /* fallthrough */ }
  }
  return { title: '', body: raw, image: '' };
}
