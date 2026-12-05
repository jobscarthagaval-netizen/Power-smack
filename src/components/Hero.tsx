import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onGetMembership: () => void;
  onExploreGym: () => void;
}

export function Hero({ onGetMembership, onExploreGym }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[88svh] lg:min-h-[94svh] flex items-end bg-[#080808] overflow-hidden pt-24 pb-12 md:pb-20"
    >
      {/* Full-bleed authentic exterior Power Smack photograph with scroll parallax */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        initial={prefersReducedMotion ? false : { scale: 1.09, opacity: 0.7 }}
        animate={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <StudioImage
          src={BUSINESS_CONFIG.photos.exteriorHero.src}
          alt={BUSINESS_CONFIG.photos.exteriorHero.alt}
          eager
          className="w-full h-full"
          objectPosition="object-[center_35%]"
          imgClassName="opacity-85"
        />
      </motion.div>

      {/* Multi-layered contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#080808]/95 via-[#080808]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(227,38,54,0.18),transparent_55%)]"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Asymmetrical left editorial column with shutter masked lines */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-5"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="h-[2px] w-10 bg-[#E32636]"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5F5F5]">
                4,500 Sq. Ft. Fitness Studio <span className="text-[#E32636] mx-1.5">·</span> Thanjavur
              </p>
            </motion.div>

            <h1 className="font-display text-[clamp(3.6rem,9.5vw,7.25rem)] leading-[0.9] tracking-[0.02em] text-[#F5F5F5] text-balance">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  UNLEASH
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.68, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-[#E32636]">YOUR</span> POWER.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-[#D4D4D4] max-w-xl leading-relaxed"
            >
              Your strength journey starts at Power Smack Fitness Studio, Thanjavur.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={onGetMembership}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#E32636] hover:bg-[#FF3434] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Membership Info</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreGym}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 border border-[#3A3A3A] bg-[#141414]/85 hover:border-[#F5F5F5] text-[#F5F5F5] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore the Gym</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#E32636] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Right anchor column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:justify-self-end w-full max-w-sm border border-[#292929] bg-[#080808]/85 backdrop-blur-md p-5 sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[#292929] pb-3 mb-4">
              <span className="font-display text-lg tracking-wider text-[#F5F5F5]">
                {BUSINESS_CONFIG.tagline}
              </span>
              <span className="text-xs font-mono text-[#E32636] uppercase tracking-wider">
                Thanjavur
              </span>
            </div>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              Spacious strength floor, cardio deck, indoor functional strip, and an attached{' '}
              <span className="text-[#F5F5F5] font-medium">8,000 sq. ft. sports turf</span> at
              Indra Nagar Main Road.
            </p>
            <div className="mt-4 pt-3 border-t border-[#292929] flex items-center justify-between text-xs text-[#A3A3A3]">
              <span>Direct Studio Line</span>
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="font-mono text-[#F5F5F5] hover:text-[#E32636] transition-colors tabular-nums"
              >
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
