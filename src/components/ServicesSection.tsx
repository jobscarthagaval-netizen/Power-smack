import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryType,
  ServiceItem,
  buildWhatsAppUrl,
} from '../config/businessConfig';
import { DisciplineSchematic } from './DisciplineSchematic';
import { MaskedReveal } from './KineticPrimitives';

interface ServicesSectionProps {
  onSelectEnquiry: (type: EnquiryType) => void;
}

export function ServicesSection({ onSelectEnquiry }: ServicesSectionProps) {
  const services: ServiceItem[] = BUSINESS_CONFIG.services;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeService = services[activeIndex] ?? services[0];

  return (
    <section
      id="training"
      className="py-20 md:py-28 bg-[#080808] border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                Training Disciplines · Interactive Blueprint
              </span>
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                BUILT FOR EVERY <span className="text-[#E32636]">REP</span> & GOAL.
              </h2>
            </MaskedReveal>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Select a training discipline to inspect the focus area, training fit, and
              enquire directly with Power Smack.
            </p>
          </div>
        </div>

        {/* Interactive Split Blueprint Console (Zero repeated gallery photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#292929] bg-[#141414]">
          {/* Left Index Selector: 01 - 08 */}
          <div
            className="lg:col-span-5 divide-y divide-[#292929] border-b lg:border-b-0 lg:border-r border-[#292929]"
            role="tablist"
            aria-label="Training disciplines"
          >
            {services.map((service, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer group ${
                    isSelected ? 'bg-[#080808]' : 'hover:bg-[#1A1A1A]'
                  }`}
                >
                  {/* Animated spring tension indicator bar */}
                  {isSelected && (
                    <motion.span
                      layoutId="active-discipline-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-y-0 left-0 w-[3px] bg-[#E32636]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isSelected ? 'text-[#E32636]' : 'text-[#737373] group-hover:text-[#A3A3A3]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-[26px] tracking-wide truncate transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#F5F5F5] translate-x-1'
                          : 'text-[#A3A3A3] group-hover:text-[#F5F5F5] group-hover:translate-x-1'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'text-[#E32636] translate-x-0 opacity-100'
                        : 'text-[#A3A3A3] -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Animated Stage */}
          <div className="lg:col-span-7 bg-[#080808] p-6 sm:p-8 md:p-10 flex flex-col justify-between min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                role="tabpanel"
                aria-label={activeService.title}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#292929] pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E32636] tabular-nums">
                      Discipline {activeService.number} / 08
                    </span>
                    <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#A3A3A3]">
                      Power Smack Studio
                    </span>
                  </div>

                  {/* Custom Niche Animated SVG Schematic */}
                  <div className="my-6 border border-[#292929] bg-[#141414] bg-architectural-grid p-4 sm:p-6">
                    <DisciplineSchematic serviceId={activeService.id} />
                  </div>

                  <h3 className="font-display text-4xl sm:text-5xl text-[#F5F5F5] tracking-wide">
                    {activeService.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#D4D4D4] leading-relaxed max-w-2xl">
                    {activeService.overview}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#292929] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#A3A3A3] font-semibold">
                      Ideal For
                    </span>
                    <span className="text-sm text-[#F5F5F5]">
                      {activeService.whoItSuits}
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#292929] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      activeService.enquiryType,
                      undefined,
                      `Enquiring about ${activeService.title}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 bg-[#E32636] hover:bg-[#FF3434] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire About {activeService.title}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectEnquiry(activeService.enquiryType)}
                    className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 border border-[#292929] hover:border-[#F5F5F5] bg-[#141414] text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Customize Enquiry
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
