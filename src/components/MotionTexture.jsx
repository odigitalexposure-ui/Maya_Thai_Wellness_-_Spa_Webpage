import { motion, useReducedMotion } from 'framer-motion';

export default function MotionTexture({ variant = 'light' }) {
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === 'dark';

  const strokeColor = isDark ? '#C8A96A' : '#8C6D32';
  const glowPrimary = isDark ? 'rgba(200, 169, 106, 0.12)' : 'rgba(200, 169, 106, 0.16)';
  const glowSecondary = isDark ? 'rgba(165, 181, 160, 0.09)' : 'rgba(23, 59, 50, 0.06)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle Drifting Silk / Botanical Wave Pattern */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 24, 0, -24, 0],
                y: [0, -16, 0, 16, 0],
              }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -inset-12 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(${strokeColor} 1px, transparent 1px), radial-gradient(${strokeColor} 0.75px, transparent 0.75px)`,
          backgroundSize: '42px 42px',
          backgroundPosition: '0 0, 21px 21px',
        }}
      />

      {/* Flowing Organic Silk Ribbons */}
      <motion.svg
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [-20, 20, -20],
                y: [0, -14, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-[110%] h-full -left-[5%] opacity-[0.08]"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 180C220 90 480 290 760 190C1040 90 1240 240 1520 150"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M-80 260C240 170 500 370 780 270C1060 170 1260 320 1520 230"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeDasharray="6 8"
        />
        <path
          d="M-80 410C260 320 520 500 810 400C1100 300 1280 450 1520 370"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
      </motion.svg>

      {/* Soft Breathing Ambient Light Orbs */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                x: [0, 30, 0],
                y: [0, -20, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl"
        style={{ background: glowPrimary }}
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.15, 1],
                x: [0, -28, 0],
                y: [0, 22, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full blur-3xl"
        style={{ background: glowSecondary }}
      />
    </div>
  );
}
