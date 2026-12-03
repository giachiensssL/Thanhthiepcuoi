import React from 'react';

interface SvgProps {
  className?: string;
}

/** Custom stylized Vietnamese-Oriental Song Hỷ (囍) vector crest */
export const SongHyCrest: React.FC<SvgProps & { strokeColor?: string; fillColor?: string }> = ({
  className = 'w-16 h-16',
  fillColor = '#D8B36A',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Biểu tượng Song Hỷ"
  >
    {/* Outer octagonal heritage frame */}
    <rect
      x="10"
      y="10"
      width="100"
      height="100"
      rx="2"
      stroke={fillColor}
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />
    <rect
      x="15"
      y="15"
      width="90"
      height="90"
      rx="1"
      stroke={fillColor}
      strokeWidth="0.7"
      strokeOpacity="0.45"
    />
    {/* Corner lotus notches */}
    <path d="M10 24L24 10M96 10L110 24M10 96L24 110M96 110L110 96" stroke={fillColor} strokeWidth="1" />

    {/* Left 喜 */}
    <g fill={fillColor}>
      <rect x="27" y="29" width="24" height="3.6" rx="0.8" />
      <rect x="37.2" y="23" width="3.6" height="17" rx="0.8" />
      <rect x="30" y="37" width="18" height="3.2" rx="0.8" />
      {/* Upper Mouth */}
      <path d="M29 44H49V55H29V44ZM32.5 47.2V51.8H45.5V47.2H32.5Z" />
      {/* Middle connecting crossbars */}
      <rect x="26" y="59.5" width="26" height="3.4" rx="0.8" />
      <rect x="31" y="55" width="3.2" height="6" />
      <rect x="43.8" y="55" width="3.2" height="6" />
      {/* Lower Mouth */}
      <path d="M29 67H49V80H29V67ZM32.5 70.5V76.5H45.5V70.5H32.5Z" />
      <rect x="37.2" y="80" width="3.6" height="11" rx="0.8" />
      <rect x="27" y="88" width="24" height="3.5" rx="0.8" />
    </g>

    {/* Right 喜 */}
    <g fill={fillColor}>
      <rect x="69" y="29" width="24" height="3.6" rx="0.8" />
      <rect x="79.2" y="23" width="3.6" height="17" rx="0.8" />
      <rect x="72" y="37" width="18" height="3.2" rx="0.8" />
      <path d="M71 44H91V55H71V44ZM74.5 47.2V51.8H87.5V47.2H74.5Z" />
      <rect x="68" y="59.5" width="26" height="3.4" rx="0.8" />
      <rect x="73" y="55" width="3.2" height="6" />
      <rect x="85.8" y="55" width="3.2" height="6" />
      <path d="M71 67H91V80H71V67ZM74.5 70.5V76.5H87.5V70.5H74.5Z" />
      <rect x="79.2" y="80" width="3.6" height="11" rx="0.8" />
      <rect x="69" y="88" width="24" height="3.5" rx="0.8" />
    </g>

    {/* Harmonious Horizontal Union Bridges (linking both 喜 into Song Hỷ 囍) */}
    <rect x="48" y="47.5" width="24" height="3" fill={fillColor} />
    <rect x="48" y="72" width="24" height="3" fill={fillColor} />
  </svg>
);

/** Symmetric Vietnamese Corner Lotus & Cloud Filigree */
export const CornerFiligree: React.FC<SvgProps & { color?: string }> = ({
  className = 'w-12 h-12',
  color = '#D8B36A',
}) => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M4 76V18C4 10.268 10.268 4 18 4H76" stroke={color} strokeWidth="1.2" strokeOpacity="0.8" />
    <path d="M11 76V22C11 15.925 15.925 11 22 11H76" stroke={color} strokeWidth="0.7" strokeOpacity="0.55" />
    {/* Vietnamese stylized cloud / lotus curl */}
    <path
      d="M18 32C18 22 25 18 32 18C27 23 23 27 18 32Z"
      stroke={color}
      strokeWidth="1"
      fill={color}
      fillOpacity="0.18"
    />
    <path
      d="M18 42C22 42 25 39 25 35C25 32 22.5 30 20 31.5"
      stroke={color}
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    <path
      d="M42 18C42 22 39 25 35 25C32 25 30 22.5 31.5 20"
      stroke={color}
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    <circle cx="15" cy="15" r="2.2" fill={color} />
  </svg>
);

/** Delicate Peach Blossom & Lotus Botanical Divider */
export const FloralDivider: React.FC<SvgProps & { color?: string; accent?: string }> = ({
  className = 'w-56 h-8',
  color = '#D8B36A',
  accent = '#E9A6A0',
}) => (
  <svg viewBox="0 0 280 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <line x1="12" y1="18" x2="108" y2="18" stroke={color} strokeWidth="0.8" strokeOpacity="0.7" />
    <line x1="172" y1="18" x2="268" y2="18" stroke={color} strokeWidth="0.8" strokeOpacity="0.7" />
    <circle cx="108" cy="18" r="1.5" fill={color} />
    <circle cx="172" cy="18" r="1.5" fill={color} />
    {/* Center 5-petal peach blossom */}
    <g transform="translate(140 18)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-7.5"
          rx="3.4"
          ry="5.5"
          fill={accent}
          fillOpacity="0.35"
          stroke={color}
          strokeWidth="0.8"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.3" fill={color} />
    </g>
    {/* Flanking tiny buds */}
    <path d="M118 18C121 15 125 15 127 18C125 21 121 21 118 18Z" stroke={color} strokeWidth="0.7" fill={accent} fillOpacity="0.25" />
    <path d="M162 18C159 15 155 15 153 18C155 21 159 21 162 18Z" stroke={color} strokeWidth="0.7" fill={accent} fillOpacity="0.25" />
  </svg>
);

/** Traditional Vietnamese Cinnabar Seal Stamp (Triện Đỏ) */
export const CinnabarSeal: React.FC<SvgProps & { label?: string }> = ({
  className = 'w-12 h-12',
  label = 'HỶ DUYÊN',
}) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label={label}>
    <rect x="4" y="4" width="56" height="56" rx="4" stroke="#8F1728" strokeWidth="2.2" fill="#8F1728" fillOpacity="0.06" />
    <rect x="8.5" y="8.5" width="47" height="47" rx="2" stroke="#8F1728" strokeWidth="0.9" strokeOpacity="0.65" />
    <text
      x="32"
      y="30"
      textAnchor="middle"
      fill="#8F1728"
      fontSize="16"
      fontFamily="Noto Serif, serif"
      fontWeight="600"
    >
      囍
    </text>
    <text
      x="32"
      y="46"
      textAnchor="middle"
      fill="#8F1728"
      fontSize="6.5"
      letterSpacing="1.6"
      fontFamily="Be Vietnam Pro, sans-serif"
      fontWeight="600"
    >
      {label}
    </text>
  </svg>
);

/** Subtle Bamboo & Cloud Side Accent */
export const BambooSilhouette: React.FC<SvgProps & { color?: string }> = ({
  className = 'w-20 h-44',
  color = '#D8B36A',
}) => (
  <svg viewBox="0 0 90 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M36 196C38 148 41 102 48 16" stroke={color} strokeWidth="1.2" strokeOpacity="0.45" />
    <path d="M40 144H44M41.5 96H45.5M44.5 52H48.5" stroke={color} strokeWidth="1.4" strokeOpacity="0.6" />
    {/* Bamboo leaves */}
    <path d="M42 126C28 118 18 119 10 125C20 129 31 129 42 126Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="0.7" strokeOpacity="0.5" />
    <path d="M44 84C58 76 69 78 79 84C68 88 56 87 44 84Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="0.7" strokeOpacity="0.5" />
    <path d="M47 44C34 35 24 37 16 44C26 48 36 47 47 44Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="0.7" strokeOpacity="0.5" />
  </svg>
);

/** Floating Peach Blossom Petals Ambient Layer */
export const FloatingPetals: React.FC<{ count?: number; tone?: 'light' | 'red' }> = ({
  count = 8,
  tone = 'light',
}) => {
  const petals = Array.from({ length: count }, (_, idx) => ({
    left: `${(idx * 13 + 7) % 92}%`,
    delay: `${(idx * 1.4) % 7}s`,
    duration: `${10 + (idx % 5) * 2.5}s`,
    size: 10 + (idx % 3) * 4,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="animate-petal absolute -top-6 block"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill="none">
            <path
              d="M10 1C14 4 17 9 14 15C11 19 6 18 4 14C2 10 5 4 10 1Z"
              fill={tone === 'red' ? '#E9A6A0' : '#E9A6A0'}
              fillOpacity={tone === 'red' ? 0.55 : 0.45}
            />
          </svg>
        </span>
      ))}
    </div>
  );
};

/** Repeating traditional Eastern swirling cloud brocade pattern for the red envelope cover */
export const EnvelopeCloudPattern: React.FC<{ idSuffix?: string }> = ({ idSuffix = 'cover' }) => {
  const patId = `hy-cloud-brocade-${idSuffix}`;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]" aria-hidden="true">
      <defs>
        <pattern id={patId} width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M16 18C16 12 22 8 28 11C33 13.5 32 21 26 22C21 23 18 19 20 15"
            fill="none"
            stroke="#4E0913"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M48 44C48 38 54 34 60 37C65 39.5 64 47 58 48C53 49 50 45 52 41"
            fill="none"
            stroke="#4E0913"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M4 50C8 44 16 44 20 49C23 53 20 59 14 59C10 59 8 55 10 52"
            fill="none"
            stroke="#4E0913"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M36 16C40 10 48 10 52 15C55 19 52 25 46 25C42 25 40 21 42 18"
            fill="none"
            stroke="#4E0913"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="2.2" fill="none" stroke="#D8B36A" strokeOpacity="0.45" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patId})`} />
    </svg>
  );
};

/** Symmetric top/bottom Lotus & Peony Mandala Canopy matching traditional silk wedding cover */
export const EnvelopeFloralMandala: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = 'w-full h-44 sm:h-52',
}) => (
  <svg
    viewBox="0 0 420 185"
    preserveAspectRatio="xMidYMin slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    {/* Central lotus fan */}
    <g transform="translate(210 0)">
      {/* Outer scalloped aura */}
      {[-66, -44, -22, 0, 22, 44, 66].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M0 10 C18 42, 22 86, 0 116 C-22 86, -18 42, 0 10 Z"
            fill="#F5EBD8"
            fillOpacity="0.92"
            stroke="#8F1728"
            strokeWidth="1.6"
          />
          <path
            d="M0 24 C10 48, 12 76, 0 98 C-12 76, -10 48, 0 24 Z"
            fill="#3B9B8F"
            fillOpacity="0.82"
            stroke="#D8B36A"
            strokeWidth="1.1"
          />
          <path
            d="M0 36 C5 52, 6 68, 0 82 C-6 68, -5 52, 0 36 Z"
            fill="#C92234"
            stroke="#ECD5A4"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {/* Secondary flanking floral rosettes & scrolling tendrils */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side}, 1)`}>
          {/* Scrolling gold filigree vines */}
          <path
            d="M52 24 C95 28, 126 56, 152 84 C168 100, 186 96, 194 82"
            stroke="#F5EBD8"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M68 58 C104 68, 132 96, 154 128 C164 142, 180 140, 186 128"
            stroke="#D8B36A"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Wing lotus */}
          <g transform="translate(128 38) rotate(32)">
            {[-28, 0, 28].map((a) => (
              <path
                key={a}
                d="M0 0 C12 20, 12 46, 0 64 C-12 46, -12 20, 0 0 Z"
                fill="#F5EBD8"
                stroke="#8F1728"
                strokeWidth="1.4"
                transform={`rotate(${a})`}
              />
            ))}
            <path
              d="M0 10 C7 24, 7 40, 0 52 C-7 40, -7 24, 0 10 Z"
              fill="#3B9B8F"
              stroke="#D8B36A"
              strokeWidth="1"
            />
          </g>
          {/* Chrysanthemum rosette */}
          <g transform="translate(86 112)">
            <circle cx="0" cy="0" r="16" fill="#F5EBD8" stroke="#8F1728" strokeWidth="1.4" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((r) => (
              <line
                key={r}
                x1="0"
                y1="-6"
                x2="0"
                y2="-15"
                stroke="#8F1728"
                strokeWidth="1.2"
                transform={`rotate(${r})`}
              />
            ))}
            <circle cx="0" cy="0" r="5" fill="#C92234" stroke="#D8B36A" strokeWidth="1" />
          </g>
          {/* Outer small floral bud */}
          <g transform="translate(174 52)">
            <circle cx="0" cy="0" r="10" fill="#F5EBD8" stroke="#8F1728" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="4" fill="#3B9B8F" />
          </g>
          {/* Delicate pearl dots */}
          <circle cx="48" cy="96" r="2.6" fill="#F5EBD8" />
          <circle cx="62" cy="126" r="2.2" fill="#ECD5A4" />
          <circle cx="116" cy="134" r="2.4" fill="#F5EBD8" />
          <circle cx="152" cy="112" r="2.4" fill="#ECD5A4" />
          <circle cx="196" cy="24" r="2.6" fill="#F5EBD8" />
        </g>
      ))}

      {/* Top center heart jewel */}
      <circle cx="0" cy="24" r="10" fill="#C92234" stroke="#F5EBD8" strokeWidth="2.2" />
      <circle cx="0" cy="24" r="4" fill="#ECD5A4" />
    </g>
  </svg>
);

/** Scalloped Lotus-Petal Circular Song Hỷ (囍) Medallion */
export const ScallopedSongHyMedallion: React.FC<SvgProps> = ({ className = 'w-44 h-44 sm:w-52 sm:h-52' }) => (
  <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Biểu tượng Song Hỷ">
    {/* 8-lobed scalloped lotus plaque in Soft Ivory */}
    <g transform="translate(110 110)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx="0"
          cy="-44"
          r="46"
          fill="#F5EBD8"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="78" fill="#F5EBD8" />
      {/* Inner crimson ring */}
      <circle cx="0" cy="0" r="73" fill="none" stroke="#B71C2C" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="68" fill="#F5EBD8" stroke="#D8B36A" strokeWidth="1" strokeOpacity="0.65" />

      {/* Bold geometric traditional Song Hỷ (囍) cut-out in Imperial Red */}
      <g fill="#B71C2C">
        {/* Left 喜 */}
        <rect x="-50" y="-44" width="42" height="7" rx="1.5" />
        <rect x="-32" y="-56" width="8" height="32" rx="1.5" />
        <rect x="-46" y="-30" width="34" height="6.5" rx="1.5" />
        {/* Left Upper Mouth */}
        <path d="M-47 -18 H-11 V4 H-47 Z M-39 -11.5 V-2.5 H-19 V-11.5 Z" fillRule="evenodd" />
        {/* Left Mid Bridge */}
        <rect x="-54" y="11" width="48" height="7" rx="1.5" />
        <rect x="-42" y="4" width="6.5" height="9" />
        <rect x="-22" y="4" width="6.5" height="9" />
        {/* Left Lower Mouth */}
        <path d="M-47 24 H-11 V47 H-47 Z M-39 30.5 V40.5 H-19 V30.5 Z" fillRule="evenodd" />
        <rect x="-32" y="47" width="8" height="12" rx="1.5" />

        {/* Right 喜 */}
        <rect x="8" y="-44" width="42" height="7" rx="1.5" />
        <rect x="24" y="-56" width="8" height="32" rx="1.5" />
        <rect x="12" y="-30" width="34" height="6.5" rx="1.5" />
        {/* Right Upper Mouth */}
        <path d="M11 -18 H47 V4 H11 Z M19 -11.5 V-2.5 H39 V-11.5 Z" fillRule="evenodd" />
        {/* Right Mid Bridge */}
        <rect x="6" y="11" width="48" height="7" rx="1.5" />
        <rect x="15.5" y="4" width="6.5" height="9" />
        <rect x="35.5" y="4" width="6.5" height="9" />
        {/* Right Lower Mouth */}
        <path d="M11 24 H47 V47 H11 Z M19 30.5 V40.5 H39 V30.5 Z" fillRule="evenodd" />
        <rect x="24" y="47" width="8" height="12" rx="1.5" />

        {/* Horizontal union bars connecting both 喜 */}
        <rect x="-14" y="-10" width="28" height="6.5" />
        <rect x="-14" y="32" width="28" height="6.5" />
      </g>
    </g>
  </svg>
);

/** Lush Botanical Floral & Leaf Side Garland for flanking Chapter 02 arch */
export const SideBotanicalFloral: React.FC<SvgProps & { flip?: boolean }> = ({
  className = 'w-40 h-80',
  flip = false,
}) => (
  <svg
    viewBox="0 0 240 460"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    {/* Graceful cascading main stem & gold accent tendril */}
    <path
      d="M28 430 C44 352, 82 288, 76 218 C70 150, 114 82, 198 34"
      stroke="#6B7F64"
      strokeWidth="1.6"
      strokeOpacity="0.68"
      strokeLinecap="round"
    />
    <path
      d="M52 380 C104 334, 134 276, 128 214 C124 166, 146 116, 190 76"
      stroke="#8FA187"
      strokeWidth="1.2"
      strokeOpacity="0.58"
      strokeLinecap="round"
    />
    <path
      d="M68 250 C112 232, 148 202, 174 162"
      stroke="#D8B36A"
      strokeWidth="1"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
    <path
      d="M42 326 C26 266, 28 192, 62 128"
      stroke="#8FA187"
      strokeWidth="1.15"
      strokeOpacity="0.55"
      strokeLinecap="round"
    />

    {/* Layered Sage & Olive Botanical Leaves */}
    {[
      { x: 170, y: 42, r: -28, s: 0.95, tone: '#7E9276' },
      { x: 146, y: 66, r: 24, s: 1.0, tone: '#5E7358' },
      { x: 120, y: 86, r: -46, s: 1.05, tone: '#8FA287' },
      { x: 162, y: 102, r: 14, s: 0.88, tone: '#7E9276' },
      { x: 96, y: 118, r: -22, s: 1.12, tone: '#5E7358' },
      { x: 64, y: 144, r: -58, s: 0.95, tone: '#98AA90' },
      { x: 132, y: 148, r: 28, s: 1.05, tone: '#7E9276' },
      { x: 158, y: 184, r: 12, s: 0.92, tone: '#5E7358' },
      { x: 88, y: 188, r: -40, s: 1.15, tone: '#8FA287' },
      { x: 52, y: 206, r: -72, s: 1.0, tone: '#5E7358' },
      { x: 118, y: 232, r: 30, s: 1.08, tone: '#7E9276' },
      { x: 74, y: 256, r: -30, s: 1.12, tone: '#98AA90' },
      { x: 40, y: 282, r: -64, s: 1.02, tone: '#5E7358' },
      { x: 108, y: 292, r: 18, s: 1.05, tone: '#7E9276' },
      { x: 86, y: 334, r: 34, s: 1.0, tone: '#8FA287' },
      { x: 46, y: 356, r: -44, s: 0.96, tone: '#5E7358' },
      { x: 68, y: 392, r: 22, s: 0.9, tone: '#7E9276' },
      { x: 34, y: 404, r: -36, s: 0.85, tone: '#98AA90' },
    ].map((leaf, idx) => (
      <g
        key={idx}
        transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}
      >
        <path
          d="M0 0 C10 -12, 28 -12, 38 0 C28 12, 10 12, 0 0 Z"
          fill={leaf.tone}
          fillOpacity="0.4"
          stroke="#536453"
          strokeWidth="0.7"
          strokeOpacity="0.48"
        />
        <path
          d="M2 0 L34 0"
          stroke="#536453"
          strokeWidth="0.55"
          strokeOpacity="0.45"
        />
      </g>
    ))}

    {/* Hero Ivory & Blush Garden Roses */}
    {[
      { cx: 106, cy: 152, r: 25, center: '#D89691' },
      { cx: 92, cy: 232, r: 29, center: '#C97A7E' },
      { cx: 70, cy: 314, r: 23, center: '#D89691' },
      { cx: 154, cy: 84, r: 18, center: '#DFABA4' },
    ].map((rose, idx) => (
      <g key={idx} transform={`translate(${rose.cx}, ${rose.cy})`}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy={-rose.r * 0.42}
            rx={rose.r * 0.56}
            ry={rose.r * 0.46}
            fill="#FBF6EC"
            fillOpacity="0.96"
            stroke="#D8B36A"
            strokeWidth="0.75"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r={rose.r * 0.56} fill="#F3E5D2" stroke="#D8B36A" strokeWidth="0.7" />
        <path
          d={`M-${rose.r * 0.34} 0 C-${rose.r * 0.22} -${rose.r * 0.35}, ${rose.r * 0.22} -${rose.r * 0.35}, ${rose.r * 0.34} 0 C${rose.r * 0.18} ${rose.r * 0.32}, -${rose.r * 0.18} ${rose.r * 0.32}, -${rose.r * 0.34} 0 Z`}
          fill="#FDF9F0"
          stroke="#C5A779"
          strokeWidth="0.7"
        />
        <circle cx="0" cy="0" r={rose.r * 0.2} fill={rose.center} fillOpacity="0.82" />
      </g>
    ))}

    {/* 5-Petal Soft Peach & Dusty Rose Blossoms */}
    {[
      { cx: 138, cy: 204, s: 1.0 },
      { cx: 58, cy: 268, s: 0.9 },
      { cx: 118, cy: 102, s: 0.85 },
      { cx: 100, cy: 364, s: 0.82 },
    ].map((blossom, idx) => (
      <g key={idx} transform={`translate(${blossom.cx}, ${blossom.cy}) scale(${blossom.s})`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-9"
            rx="5.4"
            ry="7.8"
            fill="#F4D4CE"
            fillOpacity="0.78"
            stroke="#C99B7B"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="#D8B36A" />
      </g>
    ))}

    {/* Delicate Gold & Blush Buds */}
    {[
      { cx: 194, cy: 48, r: 5.5, fill: '#E9A6A0' },
      { cx: 176, cy: 138, r: 4.5, fill: '#FBF5EA' },
      { cx: 150, cy: 248, r: 5, fill: '#E9A6A0' },
      { cx: 40, cy: 172, r: 4.5, fill: '#E9A6A0' },
      { cx: 48, cy: 332, r: 4, fill: '#D8B36A' },
      { cx: 112, cy: 398, r: 4.5, fill: '#E9A6A0' },
      { cx: 168, cy: 168, r: 2.5, fill: '#D8B36A' },
      { cx: 74, cy: 120, r: 2.5, fill: '#D8B36A' },
      { cx: 132, cy: 298, r: 2.5, fill: '#D8B36A' },
    ].map((bud, idx) => (
      <circle
        key={idx}
        cx={bud.cx}
        cy={bud.cy}
        r={bud.r}
        fill={bud.fill}
        fillOpacity="0.82"
        stroke="#C5A779"
        strokeWidth="0.5"
      />
    ))}
  </svg>
);
