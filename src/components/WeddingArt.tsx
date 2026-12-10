import React, { useId } from 'react';

/**
 * Layered Envelope SVG parts (viewBox 0 0 360 280) for 3D opening animation:
 * 1) EnvelopeBackSvg — shadow & interior pocket wall
 * 2) EnvelopeFrontPocketSvg — left/right/bottom folds + embossed floral relief
 * 3) EnvelopeFlapSvg — hinged top flap (hinge line y=24 => 8.5714%) + teardrop pearl
 */
export function EnvelopeBackSvg({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const backGrad = `envBack-${uid}`;
  const shadowId = `envShadow-${uid}`;

  return (
    <svg
      viewBox="0 0 360 280"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backGrad} x1="180" y1="24" x2="180" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D9C8B8" />
          <stop offset="55%" stopColor="#E6D7C8" />
          <stop offset="100%" stopColor="#DECDBE" />
        </linearGradient>
        <filter id={shadowId} x="-12%" y="-12%" width="124%" height="128%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#180205" floodOpacity="0.55" />
        </filter>
      </defs>
      <g filter={`url(#${shadowId})`}>
        <rect
          x="24"
          y="24"
          width="312"
          height="206"
          rx="4"
          fill={`url(#${backGrad})`}
          stroke="#DFD0C2"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

export function EnvelopeFrontPocketSvg({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const pocketGrad = `pocket-${uid}`;

  return (
    <svg
      viewBox="0 0 360 280"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={pocketGrad} x1="180" y1="120" x2="180" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFE5DA" />
          <stop offset="100%" stopColor="#E4D6C8" />
        </linearGradient>
      </defs>

      {/* Side Folds */}
      <path d="M24 24L154 134L24 230Z" fill="#F2EAE0" stroke="#DDD0C3" strokeWidth="0.9" />
      <path d="M336 24L206 134L336 230Z" fill="#EDE3D7" stroke="#DDD0C3" strokeWidth="0.9" />

      {/* Bottom V-Pocket Fold */}
      <path
        d="M24 230L180 120L336 230Z"
        fill={`url(#${pocketGrad})`}
        stroke="#D5C2B2"
        strokeWidth="1"
      />

      {/* Subtle Embossed Floral Corner Relief */}
      <g opacity="0.45" stroke="#BFA59B" strokeWidth="1.05" strokeLinecap="round">
        <path d="M52 192c-5-8 2-18 11-16 8 2 10 12 3 18-6 5-15 3-17-4" />
        <path d="M44 202c6-9 18-7 26 2M68 184c9-6 21-2 24 8M44 176c5-7 13-11 21-10" />
        <path d="M308 192c5-8-2-18-11-16-8 2-10 12-3 18 6 5 15 3 17-4" />
        <path d="M316 202c-6-9-18-7-26 2M292 184c-9-6-21-2-24 8M316 176c-5-7-13-11-21-10" />
      </g>
    </svg>
  );
}

export function EnvelopeFlapSvg({
  className = '',
  showPearl = true,
}: {
  className?: string;
  showPearl?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const flapGrad = `flap-${uid}`;
  const pearlGrad = `pearl-${uid}`;

  return (
    <svg
      viewBox="0 0 360 280"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={flapGrad} x1="180" y1="22" x2="180" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCF8F3" />
          <stop offset="100%" stopColor="#EADFCE" />
        </linearGradient>
        <radialGradient id={pearlGrad} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F4EBE6" />
          <stop offset="100%" stopColor="#CBB2B0" />
        </radialGradient>
      </defs>

      {/* Top Triangular Flap */}
      <path
        d="M24 24H336L194 148C186 155 174 155 166 148L24 24Z"
        fill={`url(#${flapGrad})`}
        stroke="#D7C5B5"
        strokeWidth="1.2"
      />

      {/* Embossed Rose Line Art on Flap */}
      <g opacity="0.52" stroke="#B79A92" strokeWidth="1.05" strokeLinecap="round">
        <path d="M180 74c5 0 9 4 8 9-1 5-6 8-11 7-6-1-9-7-7-13 3-7 12-10 19-6 8 4 11 14 7 22" />
        <path d="M161 90c-10 3-20-1-25-9 10-3 19 0 25 9Z" fill="#E9DCD0" fillOpacity="0.35" />
        <path d="M199 90c10 3 20-1 25-9-10-3-19 0-25 9Z" fill="#E9DCD0" fillOpacity="0.35" />
        <path d="M180 61c-3-9 2-17 10-20M180 61c3-8 10-12 18-10" />
        <path d="M153 72c-7-4-15-4-22 0M207 72c7-4 15-4 22 0" />
      </g>

      {/* Metallic/Pearl Eyelet at Flap Point */}
      <circle cx="180" cy="151" r="6" fill="#E8D8C8" stroke="#B79B8C" strokeWidth="1" />
      <circle cx="180" cy="151" r="2.6" fill="#C4A696" />

      {/* Hanging Teardrop Pearl (fades gently when unclasped) */}
      <g
        style={{
          opacity: showPearl ? 1 : 0,
          transform: showPearl ? 'translateY(0px) scale(1)' : 'translateY(6px) scale(0.88)',
          transformOrigin: '180px 160px',
          transition: 'opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <line x1="180" y1="154" x2="180" y2="176" stroke="#D8C2B2" strokeWidth="1.5" />
        <circle cx="180" cy="175" r="3" fill="#E8D9CE" />
        <path
          d="M180 177C186 189 191 198 191 206C191 213.2 186.1 218.5 180 218.5C173.9 218.5 169 213.2 169 206C169 198 174 189 180 177Z"
          fill={`url(#${pearlGrad})`}
          stroke="#C8B1AE"
          strokeWidth="0.9"
        />
        <ellipse cx="176.5" cy="202" rx="2.6" ry="5.5" transform="rotate(-14 176.5 202)" fill="#FFFFFF" opacity="0.72" />
      </g>
    </svg>
  );
}

/**
 * Combined static Embossed Ivory Envelope with delicate rose motifs & hanging teardrop pearl.
 */
export function EmbossedRoseEnvelopeSvg({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-[360/280] ${className}`} aria-hidden="true">
      <EnvelopeBackSvg className="absolute inset-0 w-full h-full" />
      <EnvelopeFrontPocketSvg className="absolute inset-0 w-full h-full" />
      <EnvelopeFlapSvg className="absolute inset-0 w-full h-full" />
    </div>
  );
}

/**
 * Vinyl CD with dark crimson heart label at center.
 */
export function VinylHeartRecordSvg({
  className = '',
  isPlaying = false,
}: {
  className?: string;
  isPlaying?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const discGrad = `disc-${uid}`;
  const shineGrad = `shine-${uid}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} ${isPlaying ? 'animate-vinyl-spin' : 'animate-vinyl-paused'}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={discGrad} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B2123" />
          <stop offset="48%" stopColor="#120B0D" />
          <stop offset="100%" stopColor="#080304" />
        </radialGradient>
        <linearGradient id={shineGrad} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="55%" stopColor="#D8B4B8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="100" r="96" fill={`url(#${discGrad})`} stroke="#4E2A30" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="88" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="78" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="68" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="58" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="48" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.8" />

      {/* Specular diagonal reflection */}
      <circle cx="100" cy="100" r="95" fill={`url(#${shineGrad})`} />

      {/* Center Ivory Label */}
      <circle cx="100" cy="100" r="34" fill="#F5EFEA" stroke="#D8B4B8" strokeWidth="1.2" />

      {/* Crimson Heart Center */}
      <path
        d="M100 116C100 116 83 105.5 83 94.5C83 89.2 87.2 85 92.4 85C95.7 85 98.6 86.7 100 89.3C101.4 86.7 104.3 85 107.6 85C112.8 85 117 89.2 117 94.5C117 105.5 100 116 100 116Z"
        fill="#7E0E1A"
      />
      <circle cx="100" cy="100" r="3.4" fill="#18080A" />
    </svg>
  );
}

/**
 * Draped pearl strand illustration for scrapbook borders & FAQ framing.
 */
export function PearlStrandSvg({
  className = '',
  count = 13,
}: {
  className?: string;
  count?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const pGrad = `pg-${uid}`;

  const beads = Array.from({ length: count }, (_, idx) => {
    const t = idx / Math.max(1, count - 1);
    const x = 16 + t * 288;
    const y = 26 - Math.sin(t * Math.PI) * 14 + (idx % 2 === 0 ? 0 : 1.5);
    return { x, y, r: idx === Math.floor(count / 2) ? 6.2 : 5.2 };
  });

  return (
    <svg viewBox="0 0 320 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={pGrad} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F5EAE4" />
          <stop offset="100%" stopColor="#CBB0AE" />
        </radialGradient>
      </defs>
      <path d="M16 26 Q160 2 304 26" stroke="#D8C5BC" strokeWidth="1" strokeOpacity="0.65" />
      {beads.map((b, i) => (
        <circle
          key={i}
          cx={b.x}
          cy={b.y}
          r={b.r}
          fill={`url(#${pGrad})`}
          stroke="#B99C9A"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}

/**
 * Oval monogram crest seal "E & L" over dark floral relief.
 */
export function OvalCrestMonogramSvg({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ovalGrad = `oval-${uid}`;

  return (
    <svg viewBox="0 0 220 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={ovalGrad} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FAF5EF" />
          <stop offset="100%" stopColor="#EBDCD0" />
        </radialGradient>
      </defs>

      {/* Dark botanical backdrop foliage */}
      <g opacity="0.55" stroke="#8F575D" strokeWidth="1.2">
        <path d="M110 24C122 10 144 14 152 28M110 24C98 10 76 14 68 28" />
        <path d="M40 125C20 112 18 86 34 72M180 125C200 112 202 86 186 72" />
        <path d="M44 166C24 176 26 204 44 214M176 166C196 176 194 204 176 214" />
        <path d="M110 226C124 240 146 236 154 220M110 226C96 240 74 236 66 220" />
        <circle cx="52" cy="54" r="10" fill="#5A151C" />
        <circle cx="168" cy="54" r="10" fill="#5A151C" />
        <circle cx="52" cy="196" r="10" fill="#5A151C" />
        <circle cx="168" cy="196" r="10" fill="#5A151C" />
      </g>

      {/* Outer scalloped oval seal */}
      <ellipse cx="110" cy="125" rx="74" ry="96" fill={`url(#${ovalGrad})`} stroke="#C7A6A4" strokeWidth="2" />
      <ellipse cx="110" cy="125" rx="66" ry="88" stroke="#6E1E26" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />

      {/* Botanical wreath inside crest */}
      <path d="M68 72C54 96 54 154 68 178" stroke="#9C7074" strokeWidth="1.2" />
      <path d="M152 72C166 96 166 154 152 178" stroke="#9C7074" strokeWidth="1.2" />
      <circle cx="110" cy="49" r="3" fill="#7D2932" />
      <circle cx="110" cy="201" r="3" fill="#7D2932" />

      {/* E & L Monogram */}
      <text
        x="110"
        y="133"
        textAnchor="middle"
        fill="#3B070C"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="40"
        fontStyle="italic"
      >
        E &amp; L
      </text>
      <text
        x="110"
        y="162"
        textAnchor="middle"
        fill="#6D2E35"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8.5"
        letterSpacing="3"
      >
        29 · 08 · 27
      </text>
    </svg>
  );
}

/** 6 Timeline Illustrations in fine cream botanical ink */
export function TimelineBellsSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 22c-4 2-7 8-7 16l-6 12h24l-4-12c0-7-2-13-7-16Z" fill="#F5EFEA" fillOpacity="0.1" />
      <path d="M52 24c4 2 7 8 7 16l6 12H41l4-12c0-7 2-13 7-16Z" fill="#F5EFEA" fillOpacity="0.1" />
      <path d="M42 15c-6-5-13-1-10 5M42 15c6-5 13-1 10 5" />
      <circle cx="31" cy="54" r="2.2" fill="#F5EFEA" />
      <circle cx="53" cy="54" r="2.2" fill="#F5EFEA" />
      <path d="M26 63c4-2 8-2 12 0M46 63c4-2 8-2 12 0" strokeOpacity="0.6" />
    </svg>
  );
}

export function TimelineRingsSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="34" cy="48" r="15" />
      <circle cx="51" cy="44" r="15" />
      <path d="M47 22l4 5 4-5-2-3h-4l-2 3Z" fill="#F5EFEA" fillOpacity="0.25" />
      <path d="M51 12v3M43 15l2 2M59 15l-2 2" strokeOpacity="0.75" />
    </svg>
  );
}

export function TimelineCocktailSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Left Coupe */}
      <path d="M16 32h22c0 9-5 14-11 14s-11-5-11-14Z" fill="#F5EFEA" fillOpacity="0.12" />
      <path d="M27 46v18M20 64h14" />
      {/* Right Coupe tilted */}
      <path d="M46 28h22c0 9-5 14-11 14s-11-5-11-14Z" fill="#F5EFEA" fillOpacity="0.12" />
      <path d="M57 42v22M50 64h14" />
      {/* Sparkles */}
      <path d="M41 18v5M38.5 20.5h5" strokeOpacity="0.8" />
    </svg>
  );
}

export function TimelineDinnerSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Plate */}
      <circle cx="42" cy="43" r="17" fill="#F5EFEA" fillOpacity="0.08" />
      <circle cx="42" cy="43" r="11" strokeOpacity="0.6" />
      {/* Fork left */}
      <path d="M17 24v13c0 3 4 3 4 0V24M19 24v40" />
      {/* Knife right */}
      <path d="M65 24c3 4 3 14 0 18v22" />
    </svg>
  );
}

export function TimelineCakeSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Pedestal */}
      <path d="M22 61h40M42 61v7M33 68h18" />
      {/* Bottom tier */}
      <rect x="24" y="47" width="36" height="14" rx="2" fill="#F5EFEA" fillOpacity="0.1" />
      {/* Middle tier */}
      <rect x="29" y="34" width="26" height="13" rx="2" fill="#F5EFEA" fillOpacity="0.1" />
      {/* Top tier */}
      <rect x="34" y="23" width="16" height="11" rx="2" fill="#F5EFEA" fillOpacity="0.1" />
      {/* Topper */}
      <path d="M42 23v-6M39 17c1.5-2.5 4.5-2.5 6 0" />
    </svg>
  );
}

export function TimelineBootsSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" stroke="#F5EFEA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Left Boot */}
      <path d="M21 22l12 2-2 27 8 4v6H19V49l2-27Z" fill="#F5EFEA" fillOpacity="0.14" />
      <path d="M23 36l6 4-6 4" strokeOpacity="0.7" />
      {/* Right Boot */}
      <path d="M47 20l12 2-2 27 8 4v6H45V47l2-27Z" fill="#F5EFEA" fillOpacity="0.14" />
      <path d="M49 34l6 4-6 4" strokeOpacity="0.7" />
    </svg>
  );
}

/**
 * Dress Code Clothing Rack Illustration
 */
export function DressCodeRackSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Rack Frame */}
      <path d="M46 28H274" stroke="#E8D8CE" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 28V176M264 28V176" stroke="#E8D8CE" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 176H74M246 176H282" stroke="#D8B4B8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Hanger 1 - Ivory Silk Midi Dress */}
      <path d="M96 28v8l-14 10h28L96 36" stroke="#E8D8CE" strokeWidth="1.5" />
      <path d="M84 46l-10 92c14 5 30 5 44 0l-10-92H84Z" fill="#F5EFEA" stroke="#D8C2B8" strokeWidth="1.3" />
      <path d="M88 74h16" stroke="#CBB0AE" strokeWidth="1" />

      {/* Hanger 2 - Blush Gown */}
      <path d="M144 28v8l-14 10h28l-14-10" stroke="#E8D8CE" strokeWidth="1.5" />
      <path d="M132 46l-12 108c16 6 32 6 48 0l-12-108h-24Z" fill="#D8B4B8" stroke="#B68A8E" strokeWidth="1.3" />

      {/* Hanger 3 - Olive Cocktail Dress */}
      <path d="M192 28v8l-14 10h28l-14-10" stroke="#E8D8CE" strokeWidth="1.5" />
      <path d="M180 46l-8 82c12 4 28 4 40 0l-8-82h-24Z" fill="#6F7453" stroke="#9AA07D" strokeWidth="1.3" />

      {/* Hanger 4 - Deep Espresso / Burgundy Tailored Suit */}
      <path d="M236 28v8l-16 10h32l-16-10" stroke="#E8D8CE" strokeWidth="1.5" />
      <path d="M218 46h36l4 56h-10v44h-10v-44h-4v44h-10v-44h-10l4-56Z" fill="#2A1215" stroke="#8C5960" strokeWidth="1.3" />
      <path d="M230 46l6 18 6-18" fill="#F5EFEA" />
    </svg>
  );
}

/**
 * Vintage White "JUST MARRIED" Car topped with a bow
 */
export function JustMarriedCarSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 175" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Top Satin Bow */}
      <path d="M160 32C142 12 118 22 134 38C144 44 155 38 160 32Z" fill="#F5EFEA" stroke="#D8B4B8" strokeWidth="1.5" />
      <path d="M160 32C178 12 202 22 186 38C176 44 165 38 160 32Z" fill="#F5EFEA" stroke="#D8B4B8" strokeWidth="1.5" />
      <path d="M155 36l-10 18M165 36l10 18" stroke="#D8B4B8" strokeWidth="2" strokeLinecap="round" />

      {/* Vintage Car Cabin */}
      <path
        d="M92 78C104 48 128 40 160 40C192 40 216 48 228 78H92Z"
        fill="#F5EFEA"
        stroke="#C8B6AA"
        strokeWidth="1.6"
      />
      <path d="M108 75C118 54 134 49 156 49v26H108Z" fill="#4A1118" fillOpacity="0.2" stroke="#C8B6AA" strokeWidth="1.2" />
      <path d="M212 75C202 54 186 49 164 49v26h48Z" fill="#4A1118" fillOpacity="0.2" stroke="#C8B6AA" strokeWidth="1.2" />

      {/* Car Body */}
      <path
        d="M44 114C44 90 66 76 92 76H228C254 76 276 90 276 114V128H44V114Z"
        fill="#FBF7F2"
        stroke="#C8B6AA"
        strokeWidth="1.8"
      />

      {/* Rose Garland across Trunk/Hood */}
      <circle cx="114" cy="94" r="5" fill="#D8B4B8" />
      <circle cx="128" cy="97" r="4.5" fill="#EFE0D8" />
      <circle cx="192" cy="97" r="4.5" fill="#EFE0D8" />
      <circle cx="206" cy="94" r="5" fill="#D8B4B8" />
      <path d="M110 92Q160 106 210 92" stroke="#85916B" strokeWidth="1.6" />

      {/* JUST MARRIED Plate */}
      <rect x="116" y="102" width="88" height="20" rx="3" fill="#3B070C" stroke="#D8B4B8" strokeWidth="1.2" />
      <text
        x="160"
        y="115"
        textAnchor="middle"
        fill="#F5EFEA"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="1.6"
      >
        JUST MARRIED
      </text>

      {/* Headlights & Chrome Bumper */}
      <circle cx="65" cy="98" r="7" fill="#FFF7EA" stroke="#BFA59B" strokeWidth="1.4" />
      <circle cx="255" cy="98" r="7" fill="#FFF7EA" stroke="#BFA59B" strokeWidth="1.4" />
      <rect x="38" y="124" width="244" height="7" rx="3.5" fill="#E8DDD5" stroke="#B99F94" strokeWidth="1.2" />

      {/* Wheels */}
      <circle cx="94" cy="136" r="21" fill="#1E080A" stroke="#C8B6AA" strokeWidth="2" />
      <circle cx="94" cy="136" r="10" fill="#F5EFEA" />
      <circle cx="226" cy="136" r="21" fill="#1E080A" stroke="#C8B6AA" strokeWidth="2" />
      <circle cx="226" cy="136" r="10" fill="#F5EFEA" />
    </svg>
  );
}
