import React from 'react';
import { useScrollProgress } from '../utils/useScrollFx.js';

// Slim brand-colored progress bar pinned to the top of the viewport.
// Gives the page a cinematic "you are here" feel as the user scrolls.
export default function ScrollProgress() {
  const p = useScrollProgress();
  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
