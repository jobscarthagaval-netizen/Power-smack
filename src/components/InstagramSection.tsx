import { ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { MaskedReveal } from './KineticPrimitives';

export function InstagramSection() {
  return (
    <section className="py-16 md:py-20 bg-[#080808] border-b border-[#292929]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#292929] bg-[#141414] p-7 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#A3A3A3]">
                {BUSINESS_CONFIG.contact.instagramHandle}
              </span>
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95]">
                FOLLOW THE <span className="text-[#E32636]">POWER.</span>
              </h2>
            </MaskedReveal>
            <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Follow Power Smack Fitness Studio on Instagram for official studio updates,
              training floor glimpses, and announcements in Thanjavur.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={BUSINESS_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 min-h-[50px] px-7 py-3.5 bg-[#080808] border border-[#292929] hover:border-[#E32636] hover:bg-[#E32636] text-[#F5F5F5] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Follow on Instagram</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
