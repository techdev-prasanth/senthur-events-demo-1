import { motion, useReducedMotion } from 'framer-motion';

/**
 * Connected Thaali (Mangalyam) brand emblem used sparingly for logo identity,
 * major section transitions, and the closing Tamil end card.
 */
export function ThaaliEmblem({
  className = 'w-8 h-8',
  stroke = '#C5A46D',
  accent = '#244C3A',
}: {
  className?: string;
  stroke?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Flowing sacred thread curves */}
      <path
        d="M4 10C13 10 18 22 25 22H39C46 22 51 10 60 10"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Left & right mangalyam side pendants (gundu) */}
      <circle cx="24" cy="22" r="3" stroke={stroke} strokeWidth="1.5" fill={accent} fillOpacity="0.12" />
      <circle cx="40" cy="22" r="3" stroke={stroke} strokeWidth="1.5" fill={accent} fillOpacity="0.12" />
      {/* Center connected thaali pendant */}
      <path
        d="M32 13C35.5 17 37.5 20.8 37.5 24.5C37.5 28.2 35.1 31 32 33C28.9 31 26.5 28.2 26.5 24.5C26.5 20.8 28.5 17 32 13Z"
        stroke={stroke}
        strokeWidth="1.8"
        fill={stroke}
        fillOpacity="0.18"
      />
      {/* Subtle central flame/leaf dot */}
      <path d="M32 19.5V27.5" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="32" cy="18.5" r="1.1" fill={accent} />
    </svg>
  );
}

/**
 * Animated horizontal connected-thaali line divider.
 */
export function ThaaliDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const lineColor = light ? 'rgba(255,253,245,0.45)' : 'rgba(197,164,109,0.7)';
  const strokeColor = light ? '#E8DDC8' : '#C5A46D';
  const accentColor = light ? '#FFFDF5' : '#244C3A';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-20 origin-right sm:w-32"
        style={{ backgroundColor: lineColor }}
      />
      <ThaaliEmblem className="h-6 w-10 shrink-0" stroke={strokeColor} accent={accentColor} />
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-20 origin-left sm:w-32"
        style={{ backgroundColor: lineColor }}
      />
    </div>
  );
}

/**
 * Hand-drawn botanical banana tree (Vaazhai Maram) line illustration.
 */
export function VaazhaiMaramArt({
  className = 'w-24 h-44',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Trunk */}
      <path
        d="M54 214L57 96C57.5 84 62.5 84 63 96L66 214"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M56 146H64M55 178H65" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      {/* Base leaf ring */}
      <path d="M40 214H80" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      {/* Sweeping banana leaves */}
      <path
        d="M60 94C42 74 16 68 8 44C26 42 48 56 60 88"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M60 90C76 62 98 48 114 34C102 58 84 74 62 96"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M59 86C48 54 38 28 32 10C48 22 60 52 61 86"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path
        d="M61 86C70 50 78 24 88 12C82 34 72 60 63 86"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M58 106C36 102 18 112 10 132C28 130 46 118 58 110"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.05"
      />
      {/* Leaf central veins */}
      <path d="M58 88C40 66 24 56 12 46" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.9" />
      <path d="M62 88C80 62 96 48 110 38" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.9" />
      <path d="M60 84C50 52 40 30 34 14" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.9" />
      {/* Banana bunch silhouette */}
      <path
        d="M64 102C72 106 75 118 70 130C67 136 67 142 69 148"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M65 110C73 108 78 111 79 115M66 118C74 116 79 119 80 123"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="70" cy="151" rx="2.6" ry="4.5" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

/**
 * Delicate horizontal Kolam line border inspired by Tamil doorway artistry.
 */
export function KolamBorderPattern({ className = 'w-full h-7 text-[#C5A46D]' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 480 28"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M0 14C20 2 40 26 60 14C80 2 100 26 120 14C140 2 160 26 180 14C200 2 220 26 240 14C260 2 280 26 300 14C320 2 340 26 360 14C380 2 400 26 420 14C440 2 460 26 480 14"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M0 14C20 26 40 2 60 14C80 26 100 2 120 14C140 26 160 2 180 14C200 26 220 2 240 14C260 26 280 2 300 14C320 26 340 2 360 14C380 26 400 2 420 14C440 26 460 2 480 14"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.12, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      {[30, 90, 150, 210, 270, 330, 390, 450].map((cx) => (
        <circle key={cx} cx={cx} cy="14" r="1.6" fill="currentColor" fillOpacity="0.5" />
      ))}
    </svg>
  );
}

/**
 * Minimal traditional brass Kuthu Vilakku (lamp) line illustration.
 */
export function KuthuVilakkuIcon({ className = 'w-7 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 4C15.5 8 15 11.5 18 14C21 11.5 20.5 8 18 4Z" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.18" />
      <path d="M8 19H28L23.5 24H12.5L8 19Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M18 14V19M18 24V42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14.5 31H21.5M15.5 36.5H20.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 46C11 43.2 14.1 41.5 18 41.5C21.9 41.5 25 43.2 25 46H11Z" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
