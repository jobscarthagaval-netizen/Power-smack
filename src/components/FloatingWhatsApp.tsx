import { MessageCircle } from 'lucide-react';
import { EnquiryType, buildWhatsAppUrl } from '../config/businessConfig';

interface FloatingWhatsAppProps {
  selectedEnquiry: EnquiryType;
}

export function FloatingWhatsApp({ selectedEnquiry }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl(selectedEnquiry)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Power Smack Fitness Studio on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#E32636] hover:bg-[#FF3434] text-white border border-[#FF3434]/40 shadow-lg shadow-black/50 transition-colors duration-200"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
