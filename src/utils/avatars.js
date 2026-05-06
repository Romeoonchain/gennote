// Preset NFT-style avatars + AI-generated characters (DiceBear, no API key).
// We only store the URL on-chain, never the pixels, so gas stays small.

const DICEBEAR = (style, seed) =>
  `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}&radius=16`;

export const AI_STYLES = [
  { id: 'bottts-neutral', label: 'Bot' },
  { id: 'pixel-art',      label: 'Pixel' },
  { id: 'adventurer',     label: 'Adventurer' },
  { id: 'shapes',         label: 'Shapes' },
  { id: 'identicon',      label: 'Identicon' },
];

export function generateAiAvatar(style = 'bottts-neutral', seed) {
  const finalSeed = seed ?? Math.random().toString(36).slice(2, 10);
  return { url: DICEBEAR(style, finalSeed), seed: finalSeed, style };
}

// A small curated set of preset NFT-style avatars
export const PRESETS = [
  DICEBEAR('bottts-neutral', 'genesis'),
  DICEBEAR('bottts-neutral', 'oracle'),
  DICEBEAR('pixel-art',      'phantom'),
  DICEBEAR('pixel-art',      'nebula'),
  DICEBEAR('adventurer',     'seer'),
  DICEBEAR('adventurer',     'ronin'),
  DICEBEAR('shapes',         'prism'),
  DICEBEAR('shapes',         'void'),
];

// Resize + compress an uploaded image to keep the on-chain payload small.
// Returns a data URL (JPEG, ~256px, quality 0.75).
export async function fileToCompressedDataUrl(file, maxSize = 256, quality = 0.75) {
  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  canvas.getContext('2d').drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', quality);
}
