import { ReactNode, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Industrial shutter-up reveal for display headings and key text lines.
 * Falls back cleanly to immediate render when prefers-reduced-motion is active.
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
}: MaskedRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.62,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface CurtainFrameProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Architectural shutter-wipe reveal for photography containers.
 */
export function CurtainFrame({
  children,
  delay = 0,
  className = '',
}: CurtainFrameProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxContainerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Subtle scroll-linked vertical shift for editorial depth.
 */
export function ParallaxShift({
  children,
  offset = 28,
  className = '',
}: ParallaxContainerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface KineticTickerProps {
  items: string[];
  accent?: boolean;
}

/**
 * Continuous industrial marquee divider evoking gym tempo and momentum.
 */
export function KineticTicker({ items, accent = false }: KineticTickerProps) {
  const prefersReducedMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y border-[#292929] py-3.5 select-none ${
        accent ? 'bg-[#E32636] text-white' : 'bg-[#0D0D0D] text-[#A3A3A3]'
      }`}
    >
      <motion.div
        className="flex items-center gap-8 whitespace-nowrap w-max"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: ['0%', '-33.333%'] }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span
              className={`font-display text-lg sm:text-xl tracking-[0.16em] ${
                accent ? 'text-white' : 'text-[#F5F5F5]'
              }`}
            >
              {item}
            </span>
            <span
              className={`inline-block w-2 h-2 rotate-45 ${
                accent ? 'bg-white/70' : 'bg-[#E32636]'
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
