import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryType,
  buildWhatsAppUrl,
} from '../config/businessConfig';

interface LocationAndConversionSectionProps {
  selectedEnquiry: EnquiryType;
  onChangeEnquiry: (type: EnquiryType) => void;
}

export function LocationAndConversionSection({
  selectedEnquiry,
  onChangeEnquiry,
}: LocationAndConversionSectionProps) {
  const [visitorName, setVisitorName] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  const activeTemplate =
    BUSINESS_CONFIG.enquiryTemplates.find((t) => t.id === selectedEnquiry) ??
    BUSINESS_CONFIG.enquiryTemplates[0];

  const previewLines = [activeTemplate.message];
  if (visitorName.trim()) {
    previewLines.push(`Name: ${visitorName.trim()}`);
  }
  if (customNote.trim()) {
    previewLines.push(`Note: ${customNote.trim()}`);
  }
  const previewMessage = previewLines.join('\n');

  const whatsappHref = buildWhatsAppUrl(
    selectedEnquiry,
    visitorName,
    customNote
  );

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#080808] border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: High-Conversion Dynamic WhatsApp Enquiry */}
          <div className="lg:col-span-7 border border-[#292929] bg-[#141414] p-6 sm:p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
                  Direct WhatsApp Enquiry
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                READY TO START YOUR{' '}
                <span className="text-[#E32636]">FITNESS JOURNEY?</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-xl leading-relaxed">
                Get in touch with Power Smack Fitness Studio to learn more about
                membership and training.
              </p>

              {/* Enquiry Type Selector */}
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] mb-3">
                  1. Select Enquiry Topic
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="Enquiry topic"
                >
                  {BUSINESS_CONFIG.enquiryTemplates.map((template) => {
                    const isSelected = template.id === selectedEnquiry;
                    return (
                      <button
                        key={template.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onChangeEnquiry(template.id)}
                        className={`min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-[#E32636] border-[#E32636] text-white'
                            : 'bg-[#080808] border-[#292929] text-[#A3A3A3] hover:border-[#F5F5F5] hover:text-[#F5F5F5]'
                        }`}
                      >
                        {template.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Personalization Fields */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Enter your name"
                    maxLength={80}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#292929] focus:border-[#E32636] text-sm text-[#F5F5F5] placeholder:text-[#666666] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enquiry-note"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                  >
                    Goal or Question (Optional)
                  </label>
                  <input
                    id="enquiry-note"
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g., Evening timings or trial visit"
                    maxLength={140}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#292929] focus:border-[#E32636] text-sm text-[#F5F5F5] placeholder:text-[#666666] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="mt-6 border border-[#292929] bg-[#080808] p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A3A3A3]">
                    WhatsApp Message Preview ({activeTemplate.label})
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                    aria-label="Copy prefilled WhatsApp message"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E32636]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm text-[#D4D4D4] whitespace-pre-line leading-relaxed">
                  {previewMessage}
                </p>
              </div>
            </div>

            {/* Primary WhatsApp CTA + Direct Call */}
            <div className="mt-7 pt-6 border-t border-[#292929] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 bg-[#E32636] hover:bg-[#FF3434] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat With Us</span>
              </a>

              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 border border-[#292929] hover:border-[#F5F5F5] bg-[#080808] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#F5F5F5] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Location, Editable Address Draft, Map Embed & Opening Hours */}
          <div className="lg:col-span-5 border border-[#292929] bg-[#141414] flex flex-col justify-between overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636] mb-2">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Studio Location</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-[#F5F5F5] tracking-wide">
                VISIT US IN THANJAVUR
              </h3>

              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <p className="text-[#F5F5F5] leading-relaxed">
                    {BUSINESS_CONFIG.address.draftLine}
                  </p>
                  <p className="mt-1 text-xs text-[#A3A3A3]">
                    {BUSINESS_CONFIG.address.isDraftNote}
                  </p>
                </div>

                {/* Opening Hours Placeholder */}
                <div className="pt-4 border-t border-[#292929]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] mb-2.5">
                    <Clock className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </div>
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    {BUSINESS_CONFIG.hours.slots.map((slot) => (
                      <div
                        key={slot.label}
                        className="flex items-center justify-between gap-4 text-[#A3A3A3]"
                      >
                        <span>{slot.label}</span>
                        <span className="font-mono text-[#D4D4D4]">{slot.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Contact Numbers */}
                <div className="pt-4 border-t border-[#292929] grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block uppercase tracking-wider text-[#A3A3A3]">
                      Phone
                    </span>
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="mt-1 inline-block font-mono text-sm text-[#F5F5F5] hover:text-[#E32636] tabular-nums"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <span className="block uppercase tracking-wider text-[#A3A3A3]">
                      WhatsApp
                    </span>
                    <a
                      href={BUSINESS_CONFIG.contact.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-mono text-sm text-[#F5F5F5] hover:text-[#E32636] tabular-nums"
                    >
                      {BUSINESS_CONFIG.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Area Map Embed & Directions CTA */}
            <div className="border-t border-[#292929] bg-[#080808]">
              <div className="relative h-56 sm:h-60 w-full bg-[#080808]">
                <iframe
                  title="Map area around Indra Nagar Main Road, Thanjavur"
                  src={BUSINESS_CONFIG.address.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale contrast-125 opacity-85"
                />
              </div>
              <div className="p-4 border-t border-[#292929] flex items-center justify-between gap-3">
                <span className="text-xs text-[#A3A3A3]">
                  Indra Nagar Main Road Area
                </span>
                <a
                  href={BUSINESS_CONFIG.address.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#141414] border border-[#292929] hover:border-[#E32636] text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#E32636] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
