/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EnquiryType } from './config/businessConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { KineticTicker } from './components/KineticPrimitives';
import { ServicesSection } from './components/ServicesSection';
import { FacilitiesGallery } from './components/FacilitiesGallery';
import { TurfSection } from './components/TurfSection';
import { TrainingAndTrustSection } from './components/TrainingAndTrustSection';
import { MembershipSection } from './components/MembershipSection';
import { InstagramSection } from './components/InstagramSection';
import { LocationAndConversionSection } from './components/LocationAndConversionSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryType>('general');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectEnquiryAndScroll = (type: EnquiryType) => {
    setSelectedEnquiry(type);
    scrollToSection('#contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#E32636] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onJoinClick={() => handleSelectEnquiryAndScroll('general')} />

        <main id="main-content" className="flex-1">
          <Hero
            onGetMembership={() => scrollToSection('#membership')}
            onExploreGym={() => scrollToSection('#facilities')}
          />

          <StatsStrip />

          <KineticTicker
            items={[
              'BUILT BY DISCIPLINE',
              '4,500 SQ. FT. FITNESS STUDIO',
              '8,000 SQ. FT. SPORTS TURF',
              'STRENGTH & CONDITIONING',
              'THANJAVUR',
            ]}
          />

          <ServicesSection onSelectEnquiry={handleSelectEnquiryAndScroll} />

          <FacilitiesGallery />

          <TurfSection onSelectEnquiry={handleSelectEnquiryAndScroll} />

          <KineticTicker
            accent
            items={[
              'PROCESS IS MORE IMPORTANT THAN RESULTS',
              'FRIENDLY TRAINERS',
              'SPACIOUS FLOOR',
              'POWER SMACK FITNESS STUDIO',
            ]}
          />

          <TrainingAndTrustSection />

          <MembershipSection onSelectEnquiry={handleSelectEnquiryAndScroll} />

          <InstagramSection />

          <LocationAndConversionSection
            selectedEnquiry={selectedEnquiry}
            onChangeEnquiry={setSelectedEnquiry}
          />
        </main>

        <Footer />

        <FloatingWhatsApp selectedEnquiry={selectedEnquiry} />
      </div>
    </MotionConfig>
  );
}
