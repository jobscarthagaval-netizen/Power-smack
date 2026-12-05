import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, EnquiryType, buildWhatsAppUrl } from '../config/businessConfig';
import { MaskedReveal } from './KineticPrimitives';

interface TurfSectionProps {
  onSelectEnquiry: (type: EnquiryType) => void;
}

export function TurfSection({ onSelectEnquiry }: TurfSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="turf"
      className="py-20 md:py-28 bg-[#141414] border-b border-[#292929] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Attached Outdoor Facility
                </span>
              </div>

              <MaskedReveal>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                  MORE THAN A GYM.
                  <br />
                  <span className="text-[#E32636]">A PLACE TO PLAY.</span>
                </h2>
              </MaskedReveal>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-base sm:text-lg text-[#D4D4D4] leading-relaxed max-w-xl"
              >
                Discover the attached sports turf at Power Smack Fitness Studio.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 text-sm text-[#A3A3A3] leading-relaxed max-w-lg"
              >
                Alongside our 4,500 sq. ft. indoor gym floor, Power Smack features an
                attached 8,000 sq. ft. sports turf in Thanjavur. Reach out directly on
                WhatsApp for turf availability, timings, and booking details.
              </motion.p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#292929] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl('turf')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 bg-[#E32636] hover:bg-[#FF3434] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire About Turf</span>
              </a>
              <button
                type="button"
                onClick={() => onSelectEnquiry('turf')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 border border-[#292929] hover:border-[#F5F5F5] bg-[#080808] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Draft Custom Message</span>
                <ArrowRight className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Animated Architectural Pitch Diagram */}
          <div className="lg:col-span-6 border border-[#292929] bg-[#080808] relative overflow-hidden p-6 sm:p-10 flex flex-col justify-between min-h-[340px]">
            <svg
              viewBox="0 0 600 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
            >
              <motion.rect
                x="24"
                y="24"
                width="552"
                height="352"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.line
                x1="300"
                y1="24"
                x2="300"
                y2="376"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="300"
                cy="200"
                r="56"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
              <circle cx="300" cy="200" r="3.5" fill="#E32636" />
              <motion.rect
                x="24"
                y="112"
                width="74"
                height="176"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.rect
                x="502"
                y="112"
                width="74"
                height="176"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.line
                x1="24"
                y1="376"
                x2="210"
                y2="24"
                stroke="#E32636"
                strokeOpacity="0.65"
                strokeWidth="1.25"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <div className="relative z-10 flex items-center justify-between border-b border-[#292929] pb-4">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#A3A3A3]">
                Attached Sports Turf
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#E32636]">
                Thanjavur
              </span>
            </div>

            <div className="relative z-10 my-8 sm:my-10">
              <MaskedReveal delay={0.1}>
                <p className="font-display text-6xl sm:text-7xl md:text-8xl text-[#F5F5F5] leading-none tabular-nums">
                  {BUSINESS_CONFIG.stats.turfAreaSqFt.toLocaleString('en-IN')}{' '}
                  <span className="text-[#E32636]">SQ. FT.</span>
                </p>
              </MaskedReveal>
              <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] max-w-md leading-relaxed">
                Dedicated outdoor turf footprint directly connected to the Power Smack
                Fitness Studio facility.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#292929] flex flex-wrap items-center justify-between gap-4 text-xs text-[#A3A3A3]">
              <span>Availability & slot details confirmed directly with studio</span>
              <span className="font-mono text-[#F5F5F5] tabular-nums">
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
