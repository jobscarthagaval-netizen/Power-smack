import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/businessConfig';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Training', href: '#training' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Turf', href: '#turf' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#080808] pt-14 pb-20 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#292929]">
          {/* Brand Lockup */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <BrandMark className="w-8 h-8" />
              <span className="font-display text-2xl tracking-wider text-[#F5F5F5]">
                POWER <span className="text-[#E32636]">SMACK</span>
              </span>
            </a>
            <p className="mt-3 text-sm font-medium text-[#F5F5F5]">
              Fitness Studio, Thanjavur
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E32636] font-semibold">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="mt-4 text-sm text-[#A3A3A3] max-w-sm leading-relaxed">
              {BUSINESS_CONFIG.address.draftLine}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#A3A3A3]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] mb-4">
              Connect
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="flex items-center gap-3 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E32636] shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </span>
              </a>
              <a
                href={buildWhatsAppUrl('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#E32636] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono tabular-nums">
                  WhatsApp {BUSINESS_CONFIG.contact.whatsappDisplay}
                </span>
              </a>
              <a
                href={BUSINESS_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <Instagram
                  className="w-4 h-4 text-[#E32636] shrink-0"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Thanjavur, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
