import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryType,
  buildWhatsAppUrl,
} from '../config/businessConfig';
import { MaskedReveal } from './KineticPrimitives';

interface MembershipSectionProps {
  onSelectEnquiry: (type: EnquiryType) => void;
}

export function MembershipSection({ onSelectEnquiry }: MembershipSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    annualPromoConfirmedByOwner,
    annualPromoAmountINR,
    annualPromoPeriod,
    unconfirmedDisplayText,
    tiers,
  } = BUSINESS_CONFIG.membership;

  return (
    <section
      id="membership"
      className="py-20 md:py-28 bg-[#141414] border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                Membership Options
              </span>
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                START YOUR <span className="text-[#E32636]">MEMBERSHIP</span>
              </h2>
            </MaskedReveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Current membership fees and coaching plans are shared directly by our
              studio desk to ensure accurate, up-to-date details.
            </p>
          </div>
        </div>

        {/* 3-Column Membership Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {tiers.map((tier, idx) => {
            const showConfirmedAnnualPromo =
              tier.isPromo && annualPromoConfirmedByOwner;
            const priceDisplay = showConfirmedAnnualPromo
              ? `₹${annualPromoAmountINR.toLocaleString('en-IN')}`
              : tier.confirmedPrice;

            return (
              <motion.article
                key={tier.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`relative border bg-[#080808] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                  tier.isPromo
                    ? 'border-[#E32636]/70'
                    : 'border-[#292929] hover:border-[#E32636]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#292929] pb-4">
                    <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                      {tier.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl sm:text-4xl text-[#F5F5F5] tracking-wide">
                    {tier.name}
                  </h3>

                  {/* Configurable Price Block */}
                  <div className="mt-5 py-4 border-y border-[#292929]">
                    {priceDisplay ? (
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-4xl sm:text-5xl text-[#F5F5F5] tabular-nums">
                          {priceDisplay}
                        </span>
                        {showConfirmedAnnualPromo && (
                          <span className="text-xs uppercase tracking-wider text-[#A3A3A3]">
                            {annualPromoPeriod}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="font-display text-xl sm:text-2xl tracking-wider text-[#F5F5F5] uppercase">
                        {unconfirmedDisplayText}
                      </p>
                    )}
                  </div>

                  <p className="mt-5 text-sm text-[#A3A3A3] leading-relaxed">
                    {tier.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(tier.enquiryType)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                      tier.isPromo
                        ? 'bg-[#E32636] hover:bg-[#FF3434] text-white'
                        : 'bg-[#141414] hover:bg-[#E32636] border border-[#292929] hover:border-[#E32636] text-[#F5F5F5] hover:text-white'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectEnquiry(tier.enquiryType)}
                    className="w-full min-h-[40px] text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Select in enquiry form ↓
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
