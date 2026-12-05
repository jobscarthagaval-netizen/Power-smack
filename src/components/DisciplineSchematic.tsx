import { motion, useReducedMotion } from 'motion/react';

interface DisciplineSchematicProps {
  serviceId: string;
}

/**
 * Bespoke animated SVG technical blueprints tailored to each training discipline.
 * Replaces repetitive stock/recycled photos with domain-authentic industrial fitness graphics.
 */
export function DisciplineSchematic({ serviceId }: DisciplineSchematicProps) {
  const prefersReducedMotion = useReducedMotion();

  switch (serviceId) {
    case 'weight-training':
      // Animated Olympic Barbell & Loaded Plates Blueprint
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          <line x1="28" y1="75" x2="332" y2="75" stroke="#444444" strokeWidth="4" />
          {/* Left Plates */}
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={`l-${i}`}
              x={68 - i * 14}
              y={32 + i * 8}
              width="10"
              height={86 - i * 16}
              stroke={i === 0 ? '#E32636' : '#F5F5F5'}
              strokeWidth="1.75"
              fill="#080808"
              initial={prefersReducedMotion ? false : { x: -16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
          {/* Right Plates */}
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={`r-${i}`}
              x={282 + i * 14}
              y={32 + i * 8}
              width="10"
              height={86 - i * 16}
              stroke={i === 0 ? '#E32636' : '#F5F5F5'}
              strokeWidth="1.75"
              fill="#080808"
              initial={prefersReducedMotion ? false : { x: 16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
          {/* Knurling center marks */}
          <line x1="132" y1="68" x2="132" y2="82" stroke="#E32636" strokeWidth="2" />
          <line x1="228" y1="68" x2="228" y2="82" stroke="#E32636" strokeWidth="2" />
          <circle cx="180" cy="75" r="4" fill="#E32636" />
        </svg>
      );

    case 'muscle-building':
      // Progressive Overload Staircase Vector
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          <line x1="30" y1="125" x2="330" y2="125" stroke="#292929" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((step) => {
            const h = 22 + step * 19;
            return (
              <motion.rect
                key={step}
                x={46 + step * 58}
                y={125 - h}
                width="36"
                height={h}
                fill={step === 4 ? '#E32636' : '#1C1C1C'}
                stroke={step === 4 ? '#FF3434' : '#3A3A3A'}
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                style={{ originY: 1 }}
                transition={{ duration: 0.45, delay: step * 0.07, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}
          <motion.path
            d="M46 100 L122 80 L180 62 L238 42 L314 22"
            stroke="#F5F5F5"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      );

    case 'personal-training':
      // Coaching Alignment Reticle & Form Vectors
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          <motion.circle
            cx="180"
            cy="75"
            r="52"
            stroke="#292929"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="180"
            cy="75"
            r="34"
            stroke="#E32636"
            strokeWidth="1.75"
            initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
          <line x1="100" y1="75" x2="260" y2="75" stroke="#3A3A3A" strokeWidth="1" />
          <line x1="180" y1="15" x2="180" y2="135" stroke="#3A3A3A" strokeWidth="1" />
          <circle cx="180" cy="75" r="5" fill="#F5F5F5" />
        </svg>
      );

    case 'cardio-fitness':
      // Live Endurance Cadence Waveform
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          <line x1="20" y1="75" x2="340" y2="75" stroke="#242424" strokeWidth="1" />
          <motion.path
            d="M20 75 L78 75 L96 48 L112 102 L132 28 L150 118 L168 58 L184 75 L234 75 L252 46 L268 104 L286 38 L302 98 L318 75 L340 75"
            stroke="#E32636"
            strokeWidth="2.5"
            strokeLinecap="square"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      );

    case 'fat-loss-fitness':
      // Interval Tempo & Conditioning Blocks
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => {
            const isPeak = bar % 2 === 1;
            const height = isPeak ? 86 : 42;
            return (
              <motion.rect
                key={bar}
                x={42 + bar * 36}
                y={122 - height}
                width="22"
                height={height}
                fill={isPeak ? '#E32636' : '#262626'}
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                style={{ originY: 1 }}
                transition={{ duration: 0.35, delay: bar * 0.05, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}
        </svg>
      );

    case 'bodybuilding-coaching':
      // Symmetry & Split Matrix Grid
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const highlight = (row === 1 && (col === 1 || col === 2)) || (row === 0 && col === 3);
              return (
                <motion.rect
                  key={`${row}-${col}`}
                  x={64 + col * 62}
                  y={24 + row * 36}
                  width="50"
                  height="26"
                  stroke={highlight ? '#E32636' : '#333333'}
                  fill={highlight ? 'rgba(227,38,54,0.18)' : '#0D0D0D'}
                  strokeWidth="1.5"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: (row * 4 + col) * 0.03 }}
                />
              );
            })
          )}
        </svg>
      );

    case 'diet-guidance':
      // Balanced Habit Rings
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          {[
            { cx: 110, r: 34, color: '#E32636' },
            { cx: 180, r: 42, color: '#F5F5F5' },
            { cx: 250, r: 34, color: '#525252' },
          ].map((ring, idx) => (
            <motion.circle
              key={ring.cx}
              cx={ring.cx}
              cy="75"
              r={ring.r}
              stroke={ring.color}
              strokeWidth="2.5"
              strokeDasharray="160"
              initial={prefersReducedMotion ? false : { strokeDashoffset: 160 }}
              animate={{ strokeDashoffset: 32 }}
              transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </svg>
      );

    default:
      // Transformation Programs: Continuous Progression Arc
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" fill="none" aria-hidden="true">
          <path
            d="M40 120 Q 180 120 320 26"
            stroke="#292929"
            strokeWidth="2"
          />
          <motion.path
            d="M40 120 Q 180 120 320 26"
            stroke="#E32636"
            strokeWidth="3"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.circle
            cx="320"
            cy="26"
            r="6"
            fill="#F5F5F5"
            initial={prefersReducedMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.7 }}
          />
        </svg>
      );
  }
}
