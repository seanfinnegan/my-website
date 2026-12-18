import React from "react";

// Hand-drawn ship on a wavy sea. Waves drift left (so the ship seems to sail
// right) and the ship bobs gently. `animated={false}` renders a still drawing.
const WAVE =
  "M0 110 C 20 104, 40 104, 60 110 S 100 118, 130 112 S 170 100, 200 106 " +
  "S 250 120, 290 112 S 330 102, 360 104 S 400 114, 430 110 S 470 96, 500 98 " +
  "S 540 112, 570 112 S 600 116, 620 110";

const Sea = ({ animated = true }) => (
  <svg
    className={`sea${animated ? " sea--animated" : ""}`}
    viewBox="0 30 620 95"
    role="img"
    aria-label="A small sailing ship on the open sea"
  >
    <defs>
      <path id="sea-wave" d={WAVE} />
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
  </svg>
);

export default Sea;
