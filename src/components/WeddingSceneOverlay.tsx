import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { KuthuVilakkuIcon, VaazhaiMaramArt } from './TamilMotifs';
import { ThaamboolamPlate } from './TraditionalWeddingAnimations';

type WeddingScene =
  | 'entrance'
  | 'services'
  | 'offerings'
  | 'journey'
  | 'gallery'
  | 'reception'
  | 'floral'
  | 'kolam'
  | 'contact'
  | 'about'
  | 'closing';

function GarlandArt() {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-full w-full">
      <path
        d="M0 5C100 5 100 76 200 76S300 5 400 5 500 76 600 76 700 5 800 5 900 76 1000 76 1100 5 1200 5"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".7"
        strokeWidth="1.5"
      />
      <path
        d="M0 10C100 10 100 81 200 81S300 10 400 10 500 81 600 81 700 10 800 10 900 81 1000 81 1100 10 1200 10"
        fill="none"
        stroke="#F4E6C7"
        strokeOpacity=".55"
        strokeWidth="1"
      />
      {Array.from({ length: 33 }, (_, index) => {
        const x = 20 + index * 36;
        const y = 5 + (71 * (1 - Math.cos((x * Math.PI) / 120))) / 2;
        return (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle cy="-3" r="3.2" fill={index % 4 === 0 ? '#E59B3C' : '#FFFDF5'} fillOpacity=".9" />
          <circle cx="3" r="3.2" fill={index % 4 === 0 ? '#E59B3C' : '#F4E6C7'} fillOpacity=".9" />
          <circle cy="3" r="3.2" fill={index % 4 === 0 ? '#E59B3C' : '#FFFDF5'} fillOpacity=".9" />
          <circle cx="-3" r="3.2" fill={index % 4 === 0 ? '#E59B3C' : '#F4E6C7'} fillOpacity=".9" />
          <circle r="1.8" fill="#C5A46D" />
        </g>
        );
      })}
    </svg>
  );
}

function MangoThoranamArt() {
  return (
    <svg viewBox="0 0 1200 88" preserveAspectRatio="none" className="h-full w-full">
      <path d="M0 5H1200" fill="none" stroke="#C5A46D" strokeOpacity=".8" strokeWidth="2" />
      {Array.from({ length: 31 }, (_, index) => {
        const x = 18 + index * 39;
        const angle = index % 2 === 0 ? -8 : 8;
        return (
          <g key={x} transform={`translate(${x} 7) rotate(${angle})`}>
            <path
              d="M0 0C-11 10-12 29 0 47C12 29 11 10 0 0Z"
              fill="#5F8650"
              fillOpacity=".72"
              stroke="#C8D6A0"
              strokeOpacity=".75"
              strokeWidth="1"
            />
            <path d="M0 5V42" stroke="#D8E0B8" strokeOpacity=".65" strokeWidth="1" />
          </g>
        );
      })}
      {[60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140].map((x) => (
        <g key={x} transform={`translate(${x} 58)`}>
          <circle r="4" fill="#E59B3C" />
          <circle cx="6" cy="3" r="2.5" fill="#FFFDF5" />
          <circle cx="-6" cy="3" r="2.5" fill="#FFFDF5" />
        </g>
      ))}
    </svg>
  );
}

function KolamArt({ draw }: { draw: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
      <motion.path
        d="M60 7C71 24 96 24 113 35C96 46 96 74 113 85C96 96 71 96 60 113C49 96 24 96 7 85C24 74 24 46 7 35C24 24 49 24 60 7Z"
        stroke="currentColor"
        strokeWidth="1.2"
        style={{ pathLength: draw }}
      />
      <motion.path
        d="M60 24C69 38 82 49 96 60C82 71 69 82 60 96C51 82 38 71 24 60C38 49 51 38 60 24Z"
        stroke="currentColor"
        strokeOpacity=".72"
        strokeWidth="1"
        style={{ pathLength: draw }}
      />
      <motion.path
        d="M60 42C70 48 72 52 78 60C72 68 68 72 60 78C52 72 48 68 42 60C48 52 52 48 60 42Z"
        stroke="currentColor"
        strokeOpacity=".8"
        strokeWidth="1"
        style={{ pathLength: draw }}
      />
      <circle cx="60" cy="60" r="2.5" fill="currentColor" />
    </svg>
  );
}

function FlowerArt() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
      <g fill="#F4E6C7" fillOpacity=".78">
        <ellipse cx="24" cy="10" rx="4" ry="8" />
        <ellipse cx="24" cy="38" rx="4" ry="8" />
        <ellipse cx="10" cy="24" rx="8" ry="4" />
        <ellipse cx="38" cy="24" rx="8" ry="4" />
        <ellipse cx="14" cy="14" rx="4" ry="7" transform="rotate(-45 14 14)" />
        <ellipse cx="34" cy="14" rx="4" ry="7" transform="rotate(45 34 14)" />
        <ellipse cx="14" cy="34" rx="4" ry="7" transform="rotate(45 14 34)" />
        <ellipse cx="34" cy="34" rx="4" ry="7" transform="rotate(-45 34 34)" />
      </g>
      <circle cx="24" cy="24" r="5" fill="#C5A46D" />
    </svg>
  );
}

function GopuramArt() {
  return (
    <svg viewBox="0 0 120 160" fill="none" className="h-full w-full">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 150H110M18 144H102V105H18V144ZM24 105L32 83H88L96 105M34 83L41 61H79L86 83M43 61L60 30L77 61M47 61H73" strokeWidth="1.5" />
        <path d="M41 144V124C41 112 49 105 60 105C71 105 79 112 79 124V144M30 105V93H42V105M78 105V93H90V105M44 83V71H55V83M65 83V71H76V83" strokeWidth="1.2" />
        <path d="M14 150V144M106 150V144M60 30V20M55 22H65" strokeWidth="1.3" />
        <circle cx="60" cy="96" r="2" fill="currentColor" stroke="none" />
        <circle cx="60" cy="70" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function WeddingSceneOverlay({ scene }: { scene: WeddingScene }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: overlayRef,
    offset: ['start end', 'end start'],
  });
  const foregroundY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['16%', '-16%']
  );
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['7%', '-7%']
  );
  const reverseY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-6%', '8%']
  );
  const gentleRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-4, 4]
  );
  const drawKolam = useTransform(
    scrollYProgress,
    [0.08, 0.48],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );
  const petalY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-24, 132]
  );
  const petalX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-8, 24]
  );
  const petalRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 145]
  );

  const kolam = (
    <motion.div
      style={{ y: backgroundY, opacity: 0.36 }}
      className="h-24 w-24 text-[#C5A46D] sm:h-32 sm:w-32"
    >
      <KolamArt draw={drawKolam} />
    </motion.div>
  );
  const leaves = (
    <>
      <motion.div
        style={{ y: foregroundY, rotate: gentleRotate, opacity: 0.22 }}
        className="absolute h-44 w-24 text-[#6F9674] sm:h-64 sm:w-36"
      >
        <VaazhaiMaramArt className="h-full w-full" />
      </motion.div>
      <motion.div
        style={{ y: reverseY, rotate: gentleRotate, opacity: 0.22 }}
        className="absolute h-44 w-24 -scale-x-100 text-[#6F9674] sm:h-64 sm:w-36"
      >
        <VaazhaiMaramArt className="h-full w-full" />
      </motion.div>
    </>
  );
  const petals = (
    <>
      {[0, 1, 2, 3].map((petal) => (
        <motion.span
          key={petal}
          style={{
            y: petalY,
            x: petalX,
            rotate: petalRotate,
            left: `${12 + petal * 23}%`,
            top: `${10 + (petal % 2) * 24}%`,
            opacity: 0.58,
          }}
          className="absolute h-2.5 w-1.5 rounded-full bg-[#E8A6A1]"
        />
      ))}
    </>
  );

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {scene === 'entrance' ? (
        <>
          <motion.div style={{ y: backgroundY, opacity: 0.82 }} className="absolute -top-1 left-0 h-20 w-full text-[#C5A46D] sm:h-28">
            <GarlandArt />
          </motion.div>
          <motion.div style={{ y: foregroundY, rotate: gentleRotate, opacity: 0.24 }} className="absolute top-[18%] right-0 hidden h-56 w-32 text-[#C5A46D] md:block">
            <VaazhaiMaramArt className="h-full w-full" />
          </motion.div>
          {petals}
        </>
      ) : null}

      {scene === 'services' ? (
        <>
          <div className="absolute top-8 right-3 h-24 w-24 sm:right-8 sm:h-32 sm:w-32">{kolam}</div>
          <motion.div style={{ y: reverseY, opacity: 0.45 }} className="absolute right-8 bottom-4 hidden text-[#C5A46D] sm:block">
            <KuthuVilakkuIcon className="h-16 w-11" />
          </motion.div>
        </>
      ) : null}

      {scene === 'offerings' ? (
        <>
          <motion.div style={{ y: foregroundY, rotate: gentleRotate, opacity: 0.22 }} className="absolute top-[24%] -left-7 hidden h-56 w-32 text-[#6F9674] lg:block">
            <VaazhaiMaramArt className="h-full w-full" />
          </motion.div>
          <motion.div style={{ y: reverseY, opacity: 0.27 }} className="absolute -right-7 bottom-2 hidden w-52 lg:block">
            <ThaamboolamPlate className="w-full" />
          </motion.div>
          <div className="absolute right-3 bottom-5 h-24 w-24 sm:right-8 sm:h-32 sm:w-32">{kolam}</div>
        </>
      ) : null}

      {scene === 'journey' ? (
        <>
          <div className="absolute top-12 -left-7 h-24 w-24 sm:h-32 sm:w-32">{kolam}</div>
          <div className="absolute right-2 bottom-8 hidden h-24 w-24 sm:block sm:h-32 sm:w-32">{kolam}</div>
          <motion.div style={{ y: foregroundY, opacity: 0.25 }} className="absolute top-0 right-[18%] h-16 w-[34%] text-[#C5A46D]">
            <GarlandArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'gallery' ? (
        <>
          <motion.div style={{ y: backgroundY, opacity: 0.72 }} className="absolute top-0 left-0 h-16 w-1/2 text-[#C5A46D] sm:h-20">
            <GarlandArt />
          </motion.div>
          <motion.div style={{ y: foregroundY, rotate: gentleRotate }} className="absolute right-6 bottom-8 h-9 w-9 opacity-60">
            <FlowerArt />
          </motion.div>
          <motion.div style={{ y: reverseY, rotate: gentleRotate }} className="absolute bottom-16 left-8 h-7 w-7 opacity-45">
            <FlowerArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'reception' ? (
        <>
          <motion.div style={{ y: foregroundY, opacity: 0.5 }} className="absolute top-1/4 left-4 text-[#C5A46D] sm:left-10">
            <KuthuVilakkuIcon className="h-20 w-14 sm:h-28 sm:w-20" />
          </motion.div>
          <motion.div style={{ y: reverseY, opacity: 0.42 }} className="absolute right-4 bottom-8 -scale-x-100 text-[#C5A46D] sm:right-10">
            <KuthuVilakkuIcon className="h-20 w-14 sm:h-28 sm:w-20" />
          </motion.div>
          <motion.div style={{ y: backgroundY, opacity: 0.5 }} className="absolute inset-x-0 top-0 h-16 text-[#C5A46D]">
            <GarlandArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'floral' ? (
        <>
          <div className="absolute top-8 right-2 h-24 w-24 sm:h-32 sm:w-32">{kolam}</div>
          {petals}
          <motion.div style={{ y: reverseY, rotate: gentleRotate }} className="absolute bottom-8 left-5 h-8 w-8 opacity-45">
            <FlowerArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'kolam' ? (
        <>
          <div className="absolute top-6 left-2 h-24 w-24 sm:h-32 sm:w-32">{kolam}</div>
          <div className="absolute right-2 bottom-4 hidden h-24 w-24 sm:block sm:h-32 sm:w-32">{kolam}</div>
          <motion.div style={{ y: backgroundY, opacity: 0.48 }} className="absolute inset-x-1/4 top-0 h-14 text-[#C5A46D]">
            <GarlandArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'contact' ? (
        <>
          <motion.div style={{ y: foregroundY, rotate: gentleRotate, opacity: 0.2 }} className="absolute -bottom-10 -left-7 hidden h-64 w-36 text-[#6F9674] md:block">
            <VaazhaiMaramArt className="h-full w-full" />
          </motion.div>
          <motion.div style={{ y: reverseY, rotate: gentleRotate, opacity: 0.2 }} className="absolute -right-7 -bottom-10 hidden h-64 w-36 -scale-x-100 text-[#6F9674] md:block">
            <VaazhaiMaramArt className="h-full w-full" />
          </motion.div>
          <motion.div style={{ y: backgroundY, opacity: 0.66 }} className="absolute -top-1 left-0 h-16 w-full text-[#C5A46D]">
            <GarlandArt />
          </motion.div>
        </>
      ) : null}

      {scene === 'about' ? (
        <>
          <div className="absolute top-8 right-4 h-24 w-24 sm:h-32 sm:w-32">{kolam}</div>
          <motion.div
            style={{ y: reverseY, opacity: 0.2 }}
            className="absolute right-[42%] bottom-3 hidden h-36 w-28 text-[#C5A46D] sm:block"
          >
            <GopuramArt />
          </motion.div>
          <motion.div style={{ y: foregroundY, opacity: 0.25 }} className="absolute bottom-2 left-2 hidden text-[#C5A46D] sm:block">
            <KuthuVilakkuIcon className="h-20 w-14" />
          </motion.div>
          {petals}
        </>
      ) : null}

      {scene === 'closing' ? (
        <>
          {petals}
          <motion.div style={{ y: backgroundY, opacity: 0.55 }} className="absolute inset-x-1/4 top-0 h-12 text-[#C5A46D]">
            <GarlandArt />
          </motion.div>
        </>
      ) : null}
    </div>
  );
}

export function WeddingCelebrationOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const garlandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0px', '0px'] : ['0px', '8px']
  );
  const garlandSway = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [-1.4, 1.4, -1]
  );
  const leafY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0px', '0px'] : ['-12px', '18px']
  );
  const leftLeafX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.5, 0.88, 1],
    prefersReducedMotion ? ['0px', '0px', '0px', '0px', '0px'] : ['-18px', '0px', '-8px', '5px', '0px']
  );
  const rightLeafX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.5, 0.88, 1],
    prefersReducedMotion ? ['0px', '0px', '0px', '0px', '0px'] : ['18px', '0px', '8px', '-5px', '0px']
  );
  const leafSway = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [-1.5, 1.8, -1.2]
  );
  const leftPlateX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.24, 0.34, 0.4, 1],
    prefersReducedMotion
      ? ['-120%', '-120%', '-120%', '-120%', '-120%', '-120%']
      : ['-120%', '-120%', '22%', '22%', '-120%', '-120%']
  );
  const rightPlateX = useTransform(
    scrollYProgress,
    [0, 0.54, 0.61, 0.72, 0.78, 1],
    prefersReducedMotion
      ? ['120%', '120%', '120%', '120%', '120%', '120%']
      : ['120%', '120%', '-22%', '-22%', '120%', '120%']
  );
  const leftPlateOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.24, 0.34, 0.4, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0, 0] : [0, 0, 0.28, 0.28, 0, 0]
  );
  const rightPlateOpacity = useTransform(
    scrollYProgress,
    [0, 0.56, 0.61, 0.72, 0.78, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0, 0] : [0, 0, 0.28, 0.28, 0, 0]
  );
  const plateFloat = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0px', '0px'] : ['8px', '-10px']
  );
  const petalY1 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0vh', '0vh'] : ['-12vh', '105vh']
  );
  const petalY2 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0vh', '0vh'] : ['-54vh', '72vh']
  );
  const petalY3 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0vh', '0vh'] : ['-96vh', '40vh']
  );
  const petalDrift = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0px', '0px'] : ['-12px', '28px']
  );
  const petalTurn = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 220]
  );
  const petalOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    prefersReducedMotion ? [0.5, 0.5, 0.5, 0.5] : [0.25, 0.72, 0.72, 0.25]
  );

  const petals = [
    { left: '14%', y: petalY1, drift: petalDrift },
    { left: '37%', y: petalY2, drift: petalDrift },
    { left: '64%', y: petalY3, drift: petalDrift },
    { left: '86%', y: petalY1, drift: petalDrift },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ y: garlandY, rotate: garlandSway, transformOrigin: '50% 0%' }}
        className="absolute inset-x-0 top-0 h-11 drop-shadow-[0_4px_5px_rgba(18,38,28,0.18)] sm:h-16"
      >
        <MangoThoranamArt />
      </motion.div>
      <motion.div
        style={{ y: garlandY, rotate: garlandSway, transformOrigin: '50% 0%' }}
        className="absolute inset-x-0 top-5 h-12 text-[#C5A46D] drop-shadow-[0_5px_6px_rgba(18,38,28,0.2)] sm:top-8 sm:h-20"
      >
        <GarlandArt />
      </motion.div>

      <motion.div
        style={{
          x: leftLeafX,
          y: leafY,
          rotate: leafSway,
          transformOrigin: '50% 5%',
        }}
        className="absolute top-[34%] -left-16 h-40 w-20 text-[#6F9674]/25 drop-shadow-[0_8px_8px_rgba(18,38,28,0.18)] sm:-left-24 sm:h-72 sm:w-40"
      >
        <VaazhaiMaramArt className="h-full w-full" />
      </motion.div>
      <motion.div
        style={{
          x: rightLeafX,
          y: leafY,
          rotate: leafSway,
          transformOrigin: '50% 5%',
        }}
        className="absolute top-[46%] -right-16 h-40 w-20 -scale-x-100 text-[#6F9674]/25 drop-shadow-[0_8px_8px_rgba(18,38,28,0.18)] sm:-right-24 sm:h-72 sm:w-40"
      >
        <VaazhaiMaramArt className="h-full w-full" />
      </motion.div>

      <motion.div
        style={{ x: leftPlateX, y: plateFloat, opacity: leftPlateOpacity }}
        className="absolute top-[57%] -left-20 w-[min(34vw,160px)] drop-shadow-[0_12px_14px_rgba(18,38,28,0.22)] sm:-left-24 sm:w-[min(26vw,220px)]"
      >
        <ThaamboolamPlate className="w-full" />
      </motion.div>
      <motion.div
        style={{ x: rightPlateX, y: plateFloat, opacity: rightPlateOpacity }}
        className="absolute top-[66%] -right-20 w-[min(34vw,160px)] drop-shadow-[0_12px_14px_rgba(18,38,28,0.22)] sm:-right-24 sm:w-[min(26vw,220px)]"
      >
        <ThaamboolamPlate className="w-full" />
      </motion.div>

      {petals.map((petal, index) => (
        <motion.span
          key={petal.left}
          style={{
            left: petal.left,
            y: petal.y,
            x: petal.drift,
            rotate: petalTurn,
            opacity: petalOpacity,
          }}
          className={`absolute top-0 h-2.5 w-1.5 bg-[#E8A6A1] ${
            index % 2 === 0 ? 'rounded-[100%_0_100%_0]' : 'rounded-[0_100%_0_100%]'
          }`}
        />
      ))}
    </div>
  );
}
