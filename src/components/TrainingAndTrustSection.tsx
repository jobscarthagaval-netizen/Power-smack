import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { CurtainFrame, MaskedReveal } from './KineticPrimitives';
import { StudioImage } from './StudioImage';

const TRAINING_PILLARS = [
  {
    name: 'Strength',
    detail: 'Compound free-weight and plate-loaded resistance training at your pace.',
  },
  {
    name: 'Muscle development',
    detail: 'Progressive routines across machines, dumbbells, and cable stations.',
  },
  {
    name: 'Cardio',
    detail: 'Commercial treadmills, stair climber, and conditioning lane access.',
  },
  {
    name: 'Personal training',
    detail: 'Supportive one-on-one coaching to help refine technique and consistency.',
  },
  {
    name: 'General fitness',
    detail: 'Balanced daily movement and stamina training for beginners and regulars.',
  },
];

const VERIFIED_TRUST_PILLARS = [
  {
    title: 'Spacious Fitness Environment',
    description:
      '4,500 sq. ft. of open floor room so members can train comfortably without feeling crowded.',
  },
  {
    title: 'Friendly Trainers',
    description:
      'Approachable trainers who welcome first-time visitors and guide proper exercise form.',
  },
  {
    title: 'Motivating Atmosphere',
    description:
      'A disciplined yet encouraging local training community centered around steady effort.',
  },
  {
    title: 'For Beginners & Experienced Lifters',
    description:
      'Whether starting day one or refining years of lifting experience, the floor supports every level.',
  },
];

export function TrainingAndTrustSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-[#080808] border-b border-[#292929]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part A: YOUR GOALS. YOUR TRAINING. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-7 bg-[#E32636]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Training Experience
                </span>
              </div>

              <MaskedReveal>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] leading-[0.95] text-balance">
                  YOUR GOALS.
                  <br />
                  <span className="text-[#E32636]">YOUR TRAINING.</span>
                </h2>
              </MaskedReveal>

              <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-xl leading-relaxed">
                From your first gym session to structured strength splits, Power Smack
                provides a welcoming space where steady process comes first.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#292929] border-y border-[#292929]">
              {TRAINING_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.name}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 hover:pl-2 transition-all duration-200"
                >
                  <div className="flex items-baseline gap-3 shrink-0">
                    <span className="font-mono text-xs text-[#E32636] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-[#E32636] transition-colors tracking-wide">
                      {pillar.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#A3A3A3] sm:text-right max-w-md">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Exclusive Trainer & Member Portrait with CurtainFrame reveal */}
          <div className="lg:col-span-5 relative">
            <CurtainFrame className="h-full">
              <div className="relative border border-[#292929] bg-[#141414] overflow-hidden flex flex-col justify-end min-h-[420px] h-full">
                <StudioImage
                  src={BUSINESS_CONFIG.photos.trainerAndMember.src}
                  alt={BUSINESS_CONFIG.photos.trainerAndMember.alt}
                  className="w-full h-full min-h-[420px] lg:absolute lg:inset-0"
                  objectPosition="object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7">
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#E32636]">
                    Studio Culture
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl text-[#F5F5F5] tracking-wide">
                    &ldquo;PROCESS IS MORE IMPORTANT THAN RESULTS.&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#D4D4D4]">
                    Friendly trainers supporting members inside Power Smack, Thanjavur.
                  </p>
                </div>
              </div>
            </CurtainFrame>
          </div>
        </div>

        {/* Part B: WHY POWER SMACK */}
        <div className="mt-20 pt-16 border-t border-[#292929]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
                Why Power Smack
              </p>
              <MaskedReveal>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-wide">
                  BUILT FOR CONSISTENT TRAINING.
                </h3>
              </MaskedReveal>
            </div>
            <p className="text-sm text-[#A3A3A3] max-w-md">
              Grounded in real member experience at our Thanjavur studio—no exaggerated
              claims, just space, equipment, and support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_TRUST_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-[#292929] hover:border-[#E32636]/70 bg-[#141414] p-6 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="w-8 h-8 flex items-center justify-center border border-[#292929] bg-[#080808] text-[#E32636] mb-4">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-2xl text-[#F5F5F5] tracking-wide">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
