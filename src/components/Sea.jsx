import React, { useEffect, useState } from "react";

// Hand-drawn ship on a wavy sea. Waves drift left (so the ship seems to sail
// right) and the ship bobs gently. `animated={false}` renders a still drawing.
//
// Easter egg: after two minutes on the page a whale's tail rises by the bow,
// slaps down and sinks the ship. Add ?whale to the URL to see it after 3s.
const WHALE_DELAY = 2 * 60 * 1000;
const SPLASH = [[-10, -14], [-4, -20], [4, -18], [10, -12]];
const WAVE =
  "M0 110 C 20 104, 40 104, 60 110 S 100 118, 130 112 S 170 100, 200 106 " +
  "S 250 120, 290 112 S 330 102, 360 104 S 400 114, 430 110 S 470 96, 500 98 " +
  "S 540 112, 570 112 S 600 116, 620 110";

const Sea = ({ animated = true }) => {
  const [whale, setWhale] = useState(false);

  useEffect(() => {
    if (!animated || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const delay = window.location.search.includes("whale") ? 3000 : WHALE_DELAY;
    const timer = setTimeout(() => setWhale(true), delay);
    return () => clearTimeout(timer);
  }, [animated]);

  return (
  <svg
    className={`sea${animated ? " sea--animated" : ""}${whale ? " sea--whale" : ""}`}
    viewBox="0 30 620 95"
    role="img"
    aria-label="A small sailing ship on the open sea"
  >
    <defs>
      <path id="sea-wave" d={WAVE} />
      {/* anything below the waterline is hidden, so the ship and tail sink out of view */}
      <clipPath id="sea-surface">
        <rect x="0" y="0" width="620" height="120" />
      </clipPath>
    </defs>

    <g fill="none" stroke="currentColor" strokeWidth="3"
       strokeLinecap="round" strokeLinejoin="round">
      <g className="sea__waves">
        <use href="#sea-wave" />
        <use href="#sea-wave" x="620" />
      </g>

      {/* Galway hooker: big mainsail behind the mast, foresail and jib in front */}
      {/* outer g scales the ship to 75% and sits the hull in the water; the inner g
          is animated, so it can't carry a transform itself */}
      <g clipPath="url(#sea-surface)">
      <g className="sea__sinker">
      <g transform="translate(285 118) scale(0.75) translate(-285 -110)">
      <g className="sea__ship" strokeWidth="3.3">
        {/* mainsail: high peak just aft of the mast, straight leech down to the boom end */}
        <path d="M266 88 L266 36 Q 264 24 259 14 L214 84 Q 240 89 266 88 Z" fill="var(--bg)" />
        <path d="M272 26 Q 292 58 305 88 L272 88 Z" fill="var(--bg)" />
        {/* jib: same size as the foresail, straight luff out to the bowsprit tip */}
        <path d="M340 81 L363 79" />
        <path d="M285 34 L361 79 Q 336 80 311 82 Q 300 58 285 34 Z" fill="var(--bg)" />
        <path d="M269 92 L269 4" />
        {/* pennant at the masthead */}
        <path d="M269 4 L256 7.5 L269 11 Z" fill="currentColor" />
        <path
          d="M224 92 Q 290 94 346 79 Q 344 96 334 104 Q 300 110 232 110 Q 226 102 224 92 Z"
          fill="currentColor"
        />
      </g>
      </g>
      </g>

      {/* whale's tail, hidden below the surface until the easter egg plays */}
      <path
        className="sea__tail"
        d="M376 120 Q 380 104 382 94 Q 366 90 356 78 Q 372 82 384 86 Q 396 82 412 78 Q 402 90 386 94 Q 388 104 392 120 Z"
        fill="currentColor"
      />
      {SPLASH.map(([dx, dy], i) => (
        <circle
          key={i}
          className="sea__drop"
          cx="352"
          cy="104"
          r="2"
          fill="currentColor"
          stroke="none"
          style={{ "--dx": `${dx}px`, "--dy": `${dy}px` }}
        />
      ))}
      </g>
    </g>
  </svg>
  );
};

export default Sea;
