import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { BUSINESS_CONFIG, GalleryPhoto } from '../config/businessConfig';
import { CurtainFrame, MaskedReveal, ParallaxShift } from './KineticPrimitives';
import { StudioImage } from './StudioImage';

export function FacilitiesGallery() {
  const photos = BUSINESS_CONFIG.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const mainFloor = photos[0];
  const cardioDeck = photos[1];
  const indoorTurf = photos[2];

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="facilities"
      className="py-20 md:py-28 bg-[#080808] border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                Fitness Facilities · Real Studio Photography
              </span>
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                INSIDE <span className="text-[#E32636]">POWER SMACK</span>
              </h2>
            </MaskedReveal>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Three distinct training zones inside our 4,500 sq. ft. Thanjavur studio—
              click any frame to open the fullscreen inspection view.
            </p>
          </div>
        </div>

        {/* Asymmetrical 3-Photo Facility Composition (Zero Duplicate Images) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Dominant Hero Frame: Main Strength Floor (7 cols, 4:3) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <CurtainFrame>
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="group relative w-full text-left border border-[#292929] hover:border-[#E32636]/80 bg-[#141414] overflow-hidden transition-colors duration-200 cursor-pointer block"
                aria-label={`Open full view of ${mainFloor.title}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-6 h-[2px] bg-[#E32636] z-20"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-[2px] h-6 bg-[#E32636] z-20"
                />

                <StudioImage
                  src={mainFloor.src}
                  alt={mainFloor.alt}
                  className="w-full aspect-[4/3]"
                  objectPosition={mainFloor.objectPosition}
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent z-10"
                />

                <div className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center bg-[#080808]/80 border border-[#292929] text-[#F5F5F5] group-hover:border-[#E32636] group-hover:text-[#E32636] transition-colors">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                <div className="relative lg:absolute lg:bottom-0 lg:inset-x-0 z-20 p-5 sm:p-7 bg-[#141414] lg:bg-transparent">
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                    01 · {mainFloor.zone}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#F5F5F5] tracking-wide">
                    {mainFloor.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D4D4D4] max-w-xl">
                    {mainFloor.caption}
                  </p>
                </div>
              </button>
            </CurtainFrame>

            {/* Architectural Facility Specification Strip below Main Floor */}
            <div className="border border-[#292929] bg-[#141414] p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                  Strength Zone
                </p>
                <p className="mt-1 font-display text-2xl text-[#F5F5F5]">
                  Plate-Loaded & Racks
                </p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Free weights, benches, cable stations
                </p>
              </div>
              <div className="sm:border-l sm:border-[#292929] sm:pl-5">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                  Cardio Deck
                </p>
                <p className="mt-1 font-display text-2xl text-[#F5F5F5]">
                  Daylight Windows
                </p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Commercial treadmills & stair climber
                </p>
              </div>
              <div className="sm:border-l sm:border-[#292929] sm:pl-5">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                  Conditioning
                </p>
                <p className="mt-1 font-display text-2xl text-[#F5F5F5]">
                  Indoor Turf Lane
                </p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Heavy punching bag & agility gear
                </p>
              </div>
            </div>
          </div>

          {/* Right Staggered Portrait Stack with Subtle Scroll Parallax */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <ParallaxShift offset={16}>
              <CurtainFrame delay={0.1}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(1)}
                  className="group relative w-full text-left border border-[#292929] hover:border-[#E32636]/80 bg-[#141414] overflow-hidden transition-colors duration-200 cursor-pointer block"
                  aria-label={`Open full view of ${cardioDeck.title}`}
                >
                  <StudioImage
                    src={cardioDeck.src}
                    alt={cardioDeck.alt}
                    className="w-full aspect-[4/3] lg:aspect-[16/11]"
                    objectPosition={cardioDeck.objectPosition}
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent z-10"
                  />
                  <div className="absolute top-3.5 right-3.5 z-20 w-9 h-9 flex items-center justify-center bg-[#080808]/80 border border-[#292929] text-[#F5F5F5] group-hover:border-[#E32636] group-hover:text-[#E32636] transition-colors">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 z-20 p-5">
                    <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                      02 · {cardioDeck.zone}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl text-[#F5F5F5] tracking-wide">
                      {cardioDeck.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#D4D4D4] line-clamp-2">
                      {cardioDeck.caption}
                    </p>
                  </div>
                </button>
              </CurtainFrame>
            </ParallaxShift>

            <ParallaxShift offset={-12}>
              <CurtainFrame delay={0.18}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(2)}
                  className="group relative w-full text-left border border-[#292929] hover:border-[#E32636]/80 bg-[#141414] overflow-hidden transition-colors duration-200 cursor-pointer block"
                  aria-label={`Open full view of ${indoorTurf.title}`}
                >
                  <StudioImage
                    src={indoorTurf.src}
                    alt={indoorTurf.alt}
                    className="w-full aspect-[4/3] lg:aspect-[16/11]"
                    objectPosition={indoorTurf.objectPosition}
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent z-10"
                  />
                  <div className="absolute top-3.5 right-3.5 z-20 w-9 h-9 flex items-center justify-center bg-[#080808]/80 border border-[#292929] text-[#F5F5F5] group-hover:border-[#E32636] group-hover:text-[#E32636] transition-colors">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 z-20 p-5">
                    <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E32636]">
                      03 · {indoorTurf.zone}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl text-[#F5F5F5] tracking-wide">
                      {indoorTurf.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#D4D4D4] line-clamp-2">
                      {indoorTurf.caption}
                    </p>
                  </div>
                </button>
              </CurtainFrame>
            </ParallaxShift>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox with Animated Photo Transitions */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activePhoto.title}`}
            onClick={closeLightbox}
          >
            <div
              className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-[#A3A3A3]">
                <span className="text-[#E32636] tabular-nums">
                  0{selectedIndex + 1} / 0{photos.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F5F5F5]">{activePhoto.zone}</span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="w-11 h-11 flex items-center justify-center border border-[#292929] bg-[#141414] text-[#F5F5F5] hover:border-[#E32636] hover:text-[#E32636] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="hidden sm:flex items-center justify-center w-12 h-12 border border-[#292929] bg-[#141414]/90 text-[#F5F5F5] hover:border-[#E32636] hover:text-[#E32636] transition-colors mr-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden border border-[#292929] bg-[#141414]"
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto max-w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="hidden sm:flex items-center justify-center w-12 h-12 border border-[#292929] bg-[#141414]/90 text-[#F5F5F5] hover:border-[#E32636] hover:text-[#E32636] transition-colors ml-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#292929] pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] tracking-wide">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-1 max-w-2xl">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 border border-[#292929] bg-[#141414] text-xs uppercase tracking-wider text-[#F5F5F5] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 border border-[#292929] bg-[#141414] text-xs uppercase tracking-wider text-[#F5F5F5] cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
