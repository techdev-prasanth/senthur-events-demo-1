import { motion, useReducedMotion } from 'framer-motion';

// export function AnimatedThaaliConnection({ className = '' }: { className?: string }) {
//   const prefersReducedMotion = useReducedMotion();

//   return (
//     <svg
//       viewBox="0 0 48 32"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       className={className}
//       aria-hidden="true"
//     >
//       <motion.path
//         d="M2 8C10 8 15 18 23 19"
//         stroke="#C5A46D"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         initial={prefersReducedMotion ? false : { pathLength: 0 }}
//         animate={{ pathLength: 1 }}
//         transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//       />
//       <motion.path
//         d="M46 8C38 8 33 18 25 19"
//         stroke="#C5A46D"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         initial={prefersReducedMotion ? false : { pathLength: 0 }}
//         animate={{ pathLength: 1 }}
//         transition={{ delay: 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//       />
//       <circle cx="23" cy="19" r="2.1" fill="#FFFDF5" stroke="#C5A46D" strokeWidth="1.2" />
//       <circle cx="25" cy="19" r="2.1" fill="#FFFDF5" stroke="#C5A46D" strokeWidth="1.2" />
//       <motion.g
//         initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.72, y: -3, rotate: -10 }}
//         animate={{ opacity: 1, scale: 1, y: 0, rotate: [0, 4, -2, 0] }}
//         transition={{
//           delay: prefersReducedMotion ? 0 : 0.7,
//           duration: prefersReducedMotion ? 0 : 0.85,
//           ease: [0.16, 1, 0.3, 1],
//         }}
//         style={{ transformOrigin: '24px 19px' }}
//       >
//         <path
//           d="M24 13C27 16.4 29.2 19.5 29.2 22.4C29.2 26 26.8 28.5 24 30C21.2 28.5 18.8 26 18.8 22.4C18.8 19.5 21 16.4 24 13Z"
//           fill="#C5A46D"
//           fillOpacity="0.28"
//           stroke="#C5A46D"
//           strokeWidth="1.4"
//         />
//         <path d="M24 18V25" stroke="#FFFDF5" strokeWidth="1" strokeLinecap="round" />
//       </motion.g>
//     </svg>
//   );
// }

export function AnimatedThaaliConnection({
  className = 'h-6 w-9 shrink-0',
  stroke = '#C5A46D',
  accent = '#244C3A',
}: {
  className?: string;
  stroke?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Curved thaali thread / tubular kodi ends */}
      <path
        d="M2.5 5.5C6 10.5 9.5 11.5 13 11.5M33.5 5.5C30 10.5 26.5 11.5 23 11.5"
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Side coin (Kasu) hanging rings */}
      <circle cx="8" cy="10.2" r="0.9" fill={stroke} />
      <circle cx="28" cy="10.2" r="0.9" fill={stroke} />

      {/* Left & right Kasu (traditional gold coins) */}
      <circle
        cx="7.5"
        cy="14.2"
        r="3.3"
        stroke={stroke}
        strokeWidth="1.15"
        fill={stroke}
        fillOpacity="0.18"
      />
      <circle cx="7.5" cy="14.2" r="1.4" stroke={accent} strokeWidth="0.7" opacity="0.65" />

      <circle
        cx="28.5"
        cy="14.2"
        r="3.3"
        stroke={stroke}
        strokeWidth="1.15"
        fill={stroke}
        fillOpacity="0.18"
      />
      <circle cx="28.5" cy="14.2" r="1.4" stroke={accent} strokeWidth="0.7" opacity="0.65" />

      {/* Left & right faceted Gundu (diamond gold beads) */}
      <path
        d="M11.6 11.5L13.2 9.4L14.8 11.5L13.2 13.6Z"
        stroke={stroke}
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill={stroke}
        fillOpacity="0.22"
      />
      <path
        d="M21.2 11.5L22.8 9.4L24.4 11.5L22.8 13.6Z"
        stroke={stroke}
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill={stroke}
        fillOpacity="0.22"
      />

      {/* Center Thirumangalyam (arch top + classic 3-pronged base) */}
      <path
        d="M15.1 14.5V10.6C15.1 8.8 16.4 7.8 18 7.8C19.6 7.8 20.9 8.8 20.9 10.6V14.5L21.3 19.3C21.3 19.7 20.7 19.9 20.4 19.5L19.1 16.1L18.4 19.9C18.3 20.4 17.7 20.4 17.6 19.9L16.9 16.1L15.6 19.5C15.3 19.9 14.7 19.7 14.7 19.3L15.1 14.5Z"
        stroke={stroke}
        strokeWidth="1.15"
        strokeLinejoin="round"
        fill={stroke}
        fillOpacity="0.2"
      />

      {/* Inner bar & sacred pottu dot on the Thirumangalyam */}
      <path d="M15.5 13.5H20.5" stroke={accent} strokeWidth="0.85" strokeLinecap="round" />
      <circle cx="18" cy="10.8" r="0.95" fill={accent} />
    </svg>
  );
}

export function WelcomeHands() {
  const prefersReducedMotion = useReducedMotion();
  const handPath =
    'M8 74C18 67 24 61 29 53L38 38C40 35 44 37 43 40L38 51L49 30C51 26 56 28 54 32L46 51L59 34C62 30 66 34 63 38L51 56L64 45C68 42 71 47 67 51L53 68C48 74 42 78 35 81L28 88L8 74Z';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.svg
        viewBox="0 0 82 100"
        className="absolute top-[38%] left-[max(1rem,calc((100vw-1200px)/2))] w-20 text-[#C5A46D] sm:w-28 lg:w-36"
        initial={prefersReducedMotion ? false : { x: '-125%', opacity: 0 }}
        animate={{ x: 0, opacity: 0.9 }}
        transition={{ delay: 0.15, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d={handPath} fill="#C5A46D" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 75L27 86M28 52L35 57M38 43L45 48M49 42L55 47" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </motion.svg>
      <motion.svg
        viewBox="0 0 82 100"
        className="absolute top-[38%] right-[max(1rem,calc((100vw-1200px)/2))] w-20 -scale-x-100 text-[#C5A46D] sm:w-28 lg:w-36"
        initial={prefersReducedMotion ? false : { x: '125%', opacity: 0 }}
        animate={{ x: 0, opacity: 0.9 }}
        transition={{ delay: 0.28, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d={handPath} fill="#C5A46D" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 75L27 86M28 52L35 57M38 43L45 48M49 42L55 47" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </motion.svg>

      {!prefersReducedMotion ? [0, 1, 2, 3, 4, 5].map((petal) => (
        <motion.span
          key={petal}
          className="absolute top-[24%] h-2 w-1.5 rounded-full bg-[#E8A6A1]/80"
          style={{ left: `${18 + petal * 12}%` }}
          initial={{ opacity: 0, y: -12, rotate: 0 }}
          animate={{ opacity: [0, 0.8, 0], y: [0, 150 + (petal % 3) * 34], rotate: [0, 120 + petal * 28] }}
          transition={{
            delay: 0.55 + petal * 0.16,
            duration: 1.9 + (petal % 3) * 0.25,
            ease: 'easeIn',
          }}
        />
      )) : null}
    </div>
  );
}

export function ThaamboolamPlate({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`pointer-events-none ${className}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 36, rotate: -3, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 340 190" className="h-full w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)]">
        <ellipse cx="170" cy="145" rx="151" ry="31" fill="#563A20" fillOpacity="0.48" />
        <ellipse cx="170" cy="133" rx="151" ry="34" fill="#B7863F" stroke="#E4C27D" strokeWidth="3" />
        <ellipse cx="170" cy="130" rx="137" ry="25" fill="#D9B66F" stroke="#8D612C" strokeWidth="2" />
        <ellipse cx="170" cy="128" rx="127" ry="18" fill="#527342" />

        <path d="M72 126C82 91 120 77 146 104C124 119 98 131 72 126Z" fill="#386A3F" stroke="#8AA66A" strokeWidth="1.5" />
        <path d="M81 123C100 112 119 105 141 104" stroke="#B6C58A" strokeWidth="1.3" />
        <path d="M112 137C116 100 149 83 171 106C155 125 135 137 112 137Z" fill="#477A47" stroke="#A3B879" strokeWidth="1.4" />
        <path d="M119 133L166 107" stroke="#CAD39A" strokeWidth="1.2" />
        <path d="M192 135C185 100 210 83 235 99C229 121 213 134 192 135Z" fill="#3C7043" stroke="#9DB578" strokeWidth="1.4" />
        <path d="M197 131L229 101" stroke="#CAD39A" strokeWidth="1.2" />

        <path d="M124 92C128 76 146 72 157 84L153 110C137 112 126 105 124 92Z" fill="#E8BE42" stroke="#A86F2E" strokeWidth="1.3" />
        <path d="M145 86C151 70 170 70 178 84L171 109C156 111 146 101 145 86Z" fill="#F0CF59" stroke="#A86F2E" strokeWidth="1.3" />
        <path d="M166 87C173 72 191 75 197 90L187 112C174 110 166 100 166 87Z" fill="#E5B93E" stroke="#A86F2E" strokeWidth="1.3" />
        <path d="M139 82L143 105M160 80L162 105M183 85L180 106" stroke="#C38B35" strokeWidth="1" />

        <circle cx="70" cy="118" r="17" fill="#8A5031" stroke="#D6B076" strokeWidth="2" />
        <path d="M61 114C66 106 75 106 80 114M62 121C68 115 75 115 79 121" stroke="#C39463" strokeWidth="1.4" />
        <circle cx="254" cy="119" r="17" fill="#8A5031" stroke="#D6B076" strokeWidth="2" />
        <path d="M245 115C250 107 259 107 264 115M246 122C252 116 259 116 263 122" stroke="#C39463" strokeWidth="1.4" />

        <ellipse cx="104" cy="103" rx="10" ry="7" fill="#F2D77B" stroke="#B68A42" strokeWidth="1.3" />
        <ellipse cx="235" cy="100" rx="10" ry="7" fill="#B83C37" stroke="#E1A064" strokeWidth="1.3" />
        <circle cx="92" cy="89" r="5" fill="#F5E5C4" />
        <circle cx="99" cy="84" r="5" fill="#F7F0D8" />
        <circle cx="106" cy="90" r="5" fill="#F4E6C7" />
        <circle cx="99" cy="92" r="3" fill="#D89A43" />
        <circle cx="222" cy="84" r="5" fill="#E59633" />
        <circle cx="229" cy="81" r="5" fill="#F0A640" />
        <circle cx="236" cy="86" r="5" fill="#DE8230" />
        <circle cx="229" cy="89" r="3" fill="#C44C35" />
        <path d="M32 132C80 156 259 161 308 132" fill="none" stroke="#F0D58B" strokeWidth="1.4" />
      </svg>
      {!prefersReducedMotion
        ? [0, 1, 2, 3].map((petal) => (
            <motion.span
              key={petal}
              className="absolute h-2 w-1.5 rounded-full bg-[#F0A6A1]"
              style={{ left: `${22 + petal * 17}%`, top: '48%' }}
              initial={{ opacity: 0, y: 0, x: 0, rotate: 0 }}
              whileInView={{
                opacity: [0, 0.85, 0],
                y: [0, -18 - (petal % 2) * 8, 14],
                x: [0, (petal % 2 ? 1 : -1) * (12 + petal * 3)],
                rotate: [0, 100 + petal * 35],
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.7 + petal * 0.18, duration: 2.2, ease: 'easeIn' }}
            />
          ))
        : null}
    </motion.div>
  );
}
