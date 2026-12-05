import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface CountUpProps {
  target: number;
  suffix?: string;
}

function CountUpNumber({ target, suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function StatsStrip() {
  const { gymAreaSqFt, gymAreaLabel, turfAreaSqFt, turfAreaLabel } =
    BUSINESS_CONFIG.stats;

  return (
    <section
      aria-label="Facility scale"
      className="bg-[#141414] border-y border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#292929]">
          {/* Stat 1: 4,500 SQ. FT. */}
          <div className="md:col-span-4 py-8 md:py-10 md:pr-8 flex flex-col justify-between">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-5xl sm:text-6xl text-[#F5F5F5] leading-none">
                <CountUpNumber target={gymAreaSqFt} />
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#E32636] leading-none">
                SQ. FT.
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
              {gymAreaLabel}
            </p>
          </div>

          {/* Stat 2: 8,000 SQ. FT. */}
          <div className="md:col-span-4 py-8 md:py-10 md:px-8 flex flex-col justify-between">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-5xl sm:text-6xl text-[#F5F5F5] leading-none">
                <CountUpNumber target={turfAreaSqFt} />
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#E32636] leading-none">
                SQ. FT.
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
              {turfAreaLabel}
            </p>
          </div>

          {/* Verified Studio Pillars */}
          <div className="md:col-span-4 py-8 md:py-10 md:pl-8 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-[#E32636] font-semibold">
              Power Smack Standard
            </p>
            <p className="mt-2 text-base font-medium text-[#F5F5F5] leading-snug">
              Spacious fitness floor, motivating atmosphere, and approachable trainers.
            </p>
            <p className="mt-2 text-xs text-[#A3A3A3]">
              Indra Nagar Main Road · Thanjavur
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
