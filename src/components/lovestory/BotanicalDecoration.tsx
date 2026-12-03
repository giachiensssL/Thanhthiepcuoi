import React from 'react';

/** Symmetrical organic floral arch with white roses, dusty rose buds, sage leaves & branches */
export const BotanicalFloralArch: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1120 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    {/* Curved natural wood / champagne-gold arch rim */}
    <path
      d="M84 332 C84 125, 290 28, 560 28 C830 28, 1036 125, 1036 332"
      stroke="#C5A779"
      strokeWidth="3.5"
      strokeOpacity="0.65"
    />
    <path
      d="M96 332 C96 135, 298 38, 560 38 C822 38, 1024 135, 1024 332"
      stroke="#D8C7B3"
      strokeWidth="1.5"
      strokeOpacity="0.8"
    />

    {/* Left & Right symmetric botanical clusters */}
    {[-1, 1].map((side) => (
      <g key={side} transform={side === 1 ? 'translate(1120, 0) scale(-1, 1)' : undefined}>
        {/* Delicate branching stems */}
        <path
          d="M96 290 C120 210, 165 130, 295 72"
          stroke="#536453"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />
        <path
          d="M150 220 C190 190, 235 160, 278 135"
          stroke="#899783"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        <path
          d="M235 96 C295 62, 370 42, 445 36"
          stroke="#899783"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />

        {/* Sage green eucalyptus leaves */}
        {[
          { x: 132, y: 244, r: -35, s: 1 },
          { x: 158, y: 204, r: -20, s: 0.9 },
          { x: 192, y: 162, r: -48, s: 1.05 },
          { x: 240, y: 120, r: -15, s: 0.95 },
          { x: 295, y: 84, r: 12, s: 0.85 },
          { x: 356, y: 58, r: 22, s: 0.8 },
          { x: 112, y: 282, r: -55, s: 0.95 },
        ].map((leaf, i) => (
          <path
            key={i}
            d="M0 0 C8 -10, 22 -10, 30 0 C22 10, 8 10, 0 0 Z"
            fill={i % 2 === 0 ? '#899783' : '#536453'}
            fillOpacity={i % 2 === 0 ? 0.42 : 0.3}
            stroke="#536453"
            strokeWidth="0.7"
            strokeOpacity="0.45"
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}
          />
        ))}

        {/* Ivory / White Garden Roses */}
        {[
          { cx: 152, cy: 190, r: 26 },
          { cx: 214, cy: 128, r: 30 },
          { cx: 284, cy: 84, r: 22 },
          { cx: 124, cy: 254, r: 20 },
        ].map((rose, idx) => (
          <g key={idx} transform={`translate(${rose.cx}, ${rose.cy})`}>
            <circle cx="0" cy="0" r={rose.r} fill="#F7F3EA" stroke="#C5A779" strokeWidth="0.9" />
            <circle cx="0" cy="0" r={rose.r * 0.72} fill="#E9DFD0" stroke="#D8C7B3" strokeWidth="0.8" />
            <path
              d={`M-${rose.r * 0.45} 0 C-${rose.r * 0.3} -${rose.r * 0.45}, ${rose.r * 0.3} -${rose.r * 0.45}, ${rose.r * 0.45} 0 C${rose.r * 0.25} ${rose.r * 0.4}, -${rose.r * 0.25} ${rose.r * 0.4}, -${rose.r * 0.45} 0 Z`}
              fill="#F7F3EA"
              stroke="#C5A779"
              strokeWidth="0.8"
            />
            <circle cx="0" cy="0" r={rose.r * 0.2} fill="#D7B1AA" fillOpacity="0.65" />
          </g>
        ))}

        {/* Dusty Rose tiny baby's-breath & buds */}
        {[
          { cx: 184, cy: 164, r: 7 },
          { cx: 256, cy: 112, r: 6 },
          { cx: 336, cy: 66, r: 5.5 },
          { cx: 114, cy: 218, r: 6 },
          { cx: 392, cy: 48, r: 4.5 },
        ].map((bud, idx) => (
          <circle
            key={idx}
            cx={bud.cx}
            cy={bud.cy}
            r={bud.r}
            fill="#D7B1AA"
            fillOpacity="0.65"
            stroke="#756052"
            strokeWidth="0.5"
            strokeOpacity="0.35"
          />
        ))}
      </g>
    ))}
  </svg>
);

/** Delicate dried-botanical sprig placed around scrapbook milestones & heart finale */
export const BotanicalSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = 'w-14 h-14',
  flip = false,
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    <path d="M10 54 C22 40, 34 26, 52 10" stroke="#899783" strokeWidth="1.1" strokeOpacity="0.8" />
    <path
      d="M24 38 C16 34, 14 26, 18 20 C24 24, 26 32, 24 38 Z"
      fill="#899783"
      fillOpacity="0.3"
      stroke="#536453"
      strokeWidth="0.7"
    />
    <path
      d="M34 28 C42 26, 48 30, 50 36 C42 36, 36 34, 34 28 Z"
      fill="#899783"
      fillOpacity="0.3"
      stroke="#536453"
      strokeWidth="0.7"
    />
    <circle cx="48" cy="14" r="4.5" fill="#D7B1AA" fillOpacity="0.6" stroke="#C5A779" strokeWidth="0.7" />
    <circle cx="38" cy="18" r="3" fill="#F7F3EA" stroke="#C5A779" strokeWidth="0.7" />
  </svg>
);
