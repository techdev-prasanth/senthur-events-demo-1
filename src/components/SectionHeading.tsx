import { motion } from 'framer-motion';
import { useLanguage } from '../i18n';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`${isCenter ? 'mx-auto text-center' : 'text-left'} max-w-2xl ${className}`}
    >
      <p
        className={`text-xs font-medium tracking-[0.2em] uppercase ${
          light ? 'text-[#C8E6C9]' : 'text-[#6F9674]'
        }`}
      >
        {t(eyebrow)}
      </p>
      <h2
        className={`font-display mt-3 text-[clamp(2.1rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.015em] ${
          light ? 'text-[#FFFDF5]' : 'text-[#244C3A]'
        }`}
      >
        {t(title)}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-[15px] leading-[1.7] ${
            light ? 'text-[#E8DDC8]' : 'text-[#49382C]/85'
          } ${isCenter ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
        >
          {description ? t(description) : null}
        </p>
      ) : null}
    </motion.div>
  );
}
