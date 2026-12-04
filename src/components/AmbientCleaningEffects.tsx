import React from 'react';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function SparkleStarSvg({
  className = 'w-6 h-6',
  fill = '#FDE047',
  stroke = '#2E1065',
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2L19.4 12.6L30 16L19.4 19.4L16 30L12.6 19.4L2 16L12.6 12.6L16 2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SoapBubbleSvg({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="20"
        fill="#EDE9FE"
        fillOpacity="0.45"
        stroke="#7C3AED"
        strokeWidth="1.75"
      />
      <path
        d="M14 17C16 12.5 20.5 10.5 25 11"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="13.5" cy="23" r="1.8" fill="#FFFFFF" />
      <path
        d="M32 33C34.5 30.5 36 27 36 24"
        stroke="#F472B6"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaterDropletSvg({ className = 'w-5 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5C12 2.5 4 12.2 4 18.2C4 22.8 7.58 26.5 12 26.5C16.42 26.5 20 22.8 20 18.2C20 12.2 12 2.5 12 2.5Z"
        fill="#DDD6FE"
        fillOpacity="0.7"
        stroke="#5B21B6"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 17.5C8.8 19.6 9.8 21.4 11.4 22.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SprayBottleBadge({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 10H31L33 15H19L21 10Z"
        fill="#F472B6"
        stroke="#2E1065"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15 10H21V14H15C13.9 14 13 13.1 13 12C13 10.9 13.9 10 15 10Z"
        fill="#FDE047"
        stroke="#2E1065"
        strokeWidth="2"
      />
      <path
        d="M31 12H35C36.1 12 37 12.9 37 14V16"
        stroke="#2E1065"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 19H30L33 25V39C33 40.66 31.66 42 30 42H18C16.34 42 15 40.66 15 39V25L18 19Z"
        fill="#C4B5FD"
        stroke="#2E1065"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="19"
        y="27"
        width="10"
        height="8"
        rx="2"
        fill="#FFFDF9"
        stroke="#2E1065"
        strokeWidth="1.75"
      />
      <circle cx="9" cy="11" r="1.4" fill="#7C3AED" />
      <circle cx="7" cy="15" r="1.1" fill="#EC4899" />
      <circle cx="10" cy="17" r="1.2" fill="#7C3AED" />
    </svg>
  );
}

export function PalmasMapComic() {
  return (
    <svg
      viewBox="0 0 380 210"
      fill="none"
      className="w-full h-auto"
      role="img"
      aria-label="Ilustração das regiões Norte e Sul de Palmas"
    >
      {/* Cream sky & sunny backdrop */}
      <rect x="2" y="2" width="376" height="206" rx="18" fill="#FFFDF9" stroke="#2E1065" strokeWidth="2.5" />
      <circle cx="322" cy="46" r="22" fill="#FEF08A" stroke="#2E1065" strokeWidth="2" />
      <path
        d="M322 14V20M322 72V78M290 46H296M348 46H354M300 24L304 28M340 64L344 68M344 24L340 28M304 64L300 68"
        stroke="#2E1065"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Soft hills / Tocantins horizon */}
      <path
        d="M2 152C65 130 120 135 190 148C260 160 320 132 378 144V190C378 200 370 208 360 208H20C10 208 2 200 2 190V152Z"
        fill="#EDE9FE"
        stroke="#2E1065"
        strokeWidth="2"
      />

      {/* Connecting Avenue */}
      <path
        d="M90 146C140 168 235 168 290 144"
        stroke="#6D28D9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="8 7"
      />

      {/* Palm trees */}
      <g>
        <path d="M52 154C52 128 56 106 60 92" stroke="#2E1065" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M60 92C48 82 36 86 30 96C42 93 52 94 60 92Z"
          fill="#8B5CF6"
          stroke="#2E1065"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M60 92C58 76 70 68 82 72C72 79 65 86 60 92Z"
          fill="#A78BFA"
          stroke="#2E1065"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M60 92C72 86 84 92 88 102C76 98 68 96 60 92Z"
          fill="#8B5CF6"
          stroke="#2E1065"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Norte House Card */}
      <g>
        <rect x="64" y="96" width="84" height="54" rx="10" fill="#FFFFFF" stroke="#2E1065" strokeWidth="2.2" />
        <path d="M84 128V114L106 102L128 114V128H84Z" fill="#DDD6FE" stroke="#2E1065" strokeWidth="2" strokeLinejoin="round" />
        <rect x="101" y="118" width="10" height="10" fill="#EC4899" stroke="#2E1065" strokeWidth="1.5" />
        <text
          x="106"
          y="143"
          textAnchor="middle"
          fill="#2E1065"
          fontSize="11"
          fontWeight="700"
          fontFamily="Fredoka, sans-serif"
        >
          Região Norte
        </text>
      </g>

      {/* Sul House Card */}
      <g>
        <rect x="230" y="96" width="84" height="54" rx="10" fill="#FFFFFF" stroke="#2E1065" strokeWidth="2.2" />
        <path d="M250 128V114L272 102L294 114V128H250Z" fill="#FBCFE8" stroke="#2E1065" strokeWidth="2" strokeLinejoin="round" />
        <rect x="267" y="118" width="10" height="10" fill="#7C3AED" stroke="#2E1065" strokeWidth="1.5" />
        <text
          x="272"
          y="143"
          textAnchor="middle"
          fill="#2E1065"
          fontSize="11"
          fontWeight="700"
          fontFamily="Fredoka, sans-serif"
        >
          Região Sul
        </text>
      </g>

      {/* Cute Center Location Pin */}
      <g>
        <path
          d="M190 76C177.85 76 168 85.85 168 98C168 114.5 190 134 190 134C190 134 212 114.5 212 98C212 85.85 202.15 76 190 76Z"
          fill="#EC4899"
          stroke="#2E1065"
          strokeWidth="2.2"
        />
        <circle cx="190" cy="97" r="8" fill="#FEF08A" stroke="#2E1065" strokeWidth="2" />
      </g>

      {/* Gentle Sparkles */}
      <path
        d="M150 54L152.2 60.8L159 63L152.2 65.2L150 72L147.8 65.2L141 63L147.8 60.8L150 54Z"
        fill="#FDE047"
        stroke="#2E1065"
        strokeWidth="1.4"
      />
      <path
        d="M236 46L237.8 51.2L243 53L237.8 54.8L236 60L234.2 54.8L229 53L234.2 51.2L236 46Z"
        fill="#FDE047"
        stroke="#2E1065"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function AmbientCleaningEffects({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const starFill = variant === 'dark' ? '#FEF08A' : '#FDE047';
  const starStroke = variant === 'dark' ? '#2E1065' : '#2E1065';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Floating Soap Bubbles */}
      <div className="animate-bubble-slow absolute top-14 left-[6%] opacity-75">
        <SoapBubbleSvg className="w-9 h-9 md:w-11 md:h-11" />
      </div>
      <div
        className="animate-bubble-slow absolute bottom-16 right-[7%] opacity-70"
        style={{ animationDelay: '2.8s' }}
      >
        <SoapBubbleSvg className="w-8 h-8 md:w-12 md:h-12" />
      </div>
      <div
        className="animate-bubble-slow hidden md:block absolute top-1/3 right-[44%] opacity-60"
        style={{ animationDelay: '4.6s' }}
      >
        <SoapBubbleSvg className="w-7 h-7" />
      </div>

      {/* Subtle Falling Water Droplets */}
      <div className="animate-droplet-slow absolute top-12 right-[18%] opacity-70">
        <WaterDropletSvg className="w-4 h-5" />
      </div>
      <div
        className="animate-droplet-slow hidden sm:block absolute top-28 left-[18%] opacity-60"
        style={{ animationDelay: '2.1s' }}
      >
        <WaterDropletSvg className="w-3.5 h-4.5" />
      </div>

      {/* Delicate Twinkling Sparkles */}
      <div className="animate-sparkle-slow absolute top-20 right-[11%]">
        <SparkleStarSvg className="w-5 h-5" fill={starFill} stroke={starStroke} />
      </div>
      <div
        className="animate-sparkle-slow absolute bottom-20 left-[12%]"
        style={{ animationDelay: '1.7s' }}
      >
        <SparkleStarSvg className="w-4 h-4" fill={starFill} stroke={starStroke} />
      </div>
    </div>
  );
}
