import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Training', href: '#training' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Turf', href: '#turf' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        isScrolled || mobileOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#292929]'
          : 'bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label={BUSINESS_CONFIG.brandName}
        >
          <BrandMark className="w-8 h-8 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-2xl md:text-[26px] tracking-wider text-[#F5F5F5] leading-none">
            POWER <span className="text-[#E32636]">SMACK</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A3A3A3]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1.5 hover:text-[#F5F5F5] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E32636] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#E32636] hover:bg-[#FF3434] text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#292929] bg-[#141414]/90 text-[#F5F5F5] hover:border-[#E32636] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#080808] border-t border-[#292929] px-4 py-5"
        >
          <div className="flex flex-col divide-y divide-[#292929]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="min-h-[46px] flex items-center justify-between text-base font-medium text-[#F5F5F5] hover:text-[#E32636] transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#A3A3A3]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-[#292929] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="w-full min-h-[46px] bg-[#E32636] hover:bg-[#FF3434] text-white text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Join Now
            </button>
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="w-full min-h-[44px] flex items-center justify-center border border-[#292929] bg-[#141414] text-sm font-medium text-[#F5F5F5] hover:border-[#E32636] transition-colors"
            >
              Call {BUSINESS_CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
