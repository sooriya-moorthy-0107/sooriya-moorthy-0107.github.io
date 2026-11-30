import React, { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CyberWitch3DProps {
  /** Overall wrapper width – the character scales to fit */
  size?: 'sm' | 'md' | 'lg';
  /** Disable mouse-tracking (used inside the intro where the parent already sways) */
  disableTilt?: boolean;
  /** Extra className on the outer wrapper */
  className?: string;
}

/**
 * Interactive 3D holographic viewer for the Cyber Witch Lokah v2.0 model.
 *
 * Techniques:
 *  - CSS `perspective` + `transform-style: preserve-3d` with mouse-reactive rotateX/Y
 *  - Multi-layer parallax: back-glow → character → scan overlay → front particles
 *  - Rotating holographic platform ring
 *  - Dynamic radial-gradient lighting that follows the cursor
 *  - Edge-glow / rim-light that shifts with viewing angle
 */
export default function CyberWitch3D({
  size = 'md',
  disableTilt = false,
  className = '',
}: CyberWitch3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  /* ── tilt physics ── */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 180, damping: 22 });
  const springY = useSpring(my, { stiffness: 180, damping: 22 });

  // Rotation derived from normalised mouse pos (-0.5 → 0.5)
  const rotY = useTransform(springX, [-0.5, 0.5], ['-18deg', '18deg']);
  const rotX = useTransform(springY, [-0.5, 0.5], ['14deg', '-14deg']);

  // Parallax offsets for depth layers
  const layerBackX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const layerBackY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const layerFrontX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const layerFrontY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  // Dynamic spotlight position
  const spotX = useTransform(springX, [-0.5, 0.5], ['20%', '80%']);
  const spotY = useTransform(springY, [-0.5, 0.5], ['20%', '80%']);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disableTilt || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width - 0.5);
      my.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [disableTilt, mx, my],
  );

  const handleLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  /* ── size map ── */
  const sizeMap = {
    sm: { w: 'w-[160px] sm:w-[190px]', h: 'h-[220px] sm:h-[260px]' },
    md: { w: 'w-[200px] sm:w-[240px]', h: 'h-[280px] sm:h-[330px]' },
    lg: { w: 'w-[260px] sm:w-[310px]', h: 'h-[360px] sm:h-[420px]' },
  };
  const dim = sizeMap[size];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative ${dim.w} ${dim.h} select-none ${className}`}
      style={{ perspective: '900px' }}
    >
      {/* ── 3D tilt wrapper ── */}
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX: disableTilt ? 0 : rotX,
          rotateY: disableTilt ? 0 : rotY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ═══ LAYER -3 : Deep background energy pulse ═══ */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            translateX: layerBackX,
            translateY: layerBackY,
            translateZ: '-50px',
          }}
        >
          <motion.div
            className="absolute inset-[-20%] rounded-full bg-gradient-radial from-cyan-600/25 via-blue-700/15 to-transparent blur-3xl"
            animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* ═══ LAYER -2 : Holographic hex-grid back-plate ═══ */}
        <motion.div
          className="absolute inset-[5%] rounded-2xl border border-cyan-500/10 pointer-events-none overflow-hidden"
          style={{ translateZ: '-30px' }}
        >
          <div
            className="w-full h-full opacity-[0.07]"
            style={{
              backgroundImage: `
                linear-gradient(60deg, rgba(0,240,255,0.15) 25%, transparent 25.5%,
                  transparent 75%, rgba(0,240,255,0.15) 75.5%),
                linear-gradient(-60deg, rgba(0,240,255,0.15) 25%, transparent 25.5%,
                  transparent 75%, rgba(0,240,255,0.15) 75.5%)`,
              backgroundSize: '36px 62px',
            }}
          />
        </motion.div>

        {/* ═══ LAYER -1 : Vertical energy streams behind character ═══ */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ translateZ: '-15px' }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] bg-gradient-to-t from-transparent via-cyan-400/40 to-transparent"
              style={{
                left: `${18 + i * 16}%`,
                height: '120%',
                top: '-10%',
              }}
              animate={{ y: ['-20%', '20%'] }}
              transition={{
                duration: 2.5 + i * 0.4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>

        {/* ═══ LAYER 0 : THE CHARACTER — depth anchor ═══ */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ translateZ: '0px' }}
        >
          <div className="relative w-[85%] h-[85%]">
            <img
              src="/assets/images/cyber-witch-lokah.jpg"
              alt="Cyber Witch Lokah v2.0"
              className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(0,240,255,0.35)]"
              draggable={false}
            />

            {/* Dynamic spotlight that follows mouse */}
            <motion.div
              className="absolute inset-0 pointer-events-none mix-blend-soft-light"
              style={{
                background: `radial-gradient(ellipse 60% 50% at ${spotX} ${spotY}, rgba(0,240,255,0.30) 0%, transparent 70%)`,
              }}
            />

            {/* Rim-light on the right edge — shifts with tilt */}
            <motion.div
              className="absolute inset-y-[10%] right-0 w-[6%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(to left, rgba(0,240,255,0.25), transparent)',
                opacity: useTransform(springX, [-0.5, 0.5], [0, 0.7]),
              }}
            />
            {/* Mirror rim-light on the left */}
            <motion.div
              className="absolute inset-y-[10%] left-0 w-[6%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(to right, rgba(0,240,255,0.25), transparent)',
                opacity: useTransform(springX, [-0.5, 0.5], [0.7, 0]),
              }}
            />
          </div>
        </motion.div>

        {/* ═══ LAYER +1 : Holographic scanlines ═══ */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ translateZ: '15px' }}
        >
          {/* Horizontal scanlines */}
          <div
            className="w-full h-full opacity-[0.06]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,240,255,0.12) 3px, rgba(0,240,255,0.12) 4px)',
            }}
          />
          {/* Moving scan bar */}
          <motion.div
            className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

        {/* ═══ LAYER +2 : Floating data particles ═══ */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            translateX: layerFrontX,
            translateY: layerFrontY,
            translateZ: '35px',
          }}
        >
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-cyan-400"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${5 + Math.random() * 90}%`,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                y: [0, -20 - Math.random() * 30],
                scale: [0.5, 1, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: 'easeOut',
              }}
            />
          ))}
        </motion.div>

        {/* ═══ LAYER +3 : Holographic shimmer pass ═══ */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl"
          style={{ translateZ: '20px' }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-transparent via-cyan-400/10 to-transparent skew-x-12"
            animate={{ x: ['-150%', '250%'] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
          />
        </motion.div>

        {/* ═══ BASE : Rotating holographic platform ═══ */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%]"
          style={{ perspective: '400px', translateZ: '-10px' } as React.CSSProperties}
        >
          {/* Outer rotating ring */}
          <motion.div
            className="relative w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="w-full h-[18px] border border-cyan-500/30 rounded-[50%] mx-auto"
              style={{ rotateX: '72deg' }}
              animate={{ rotateZ: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            {/* Inner rotating ring (counter-rotate) */}
            <motion.div
              className="absolute inset-0 w-[70%] h-[14px] border border-cyan-400/20 rounded-[50%] mx-auto mt-[2px]"
              style={{ rotateX: '72deg' }}
              animate={{ rotateZ: [360, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>

          {/* Platform glow */}
          <div className="w-[90%] h-3 mx-auto -mt-2 bg-cyan-500/20 blur-xl rounded-full" />
        </div>
      </motion.div>

      {/* ── Designation label ── */}
      <motion.div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/50 border border-cyan-500/25"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-[8px] sm:text-[9px] font-mono text-cyan-400/80 tracking-[0.2em]">
          LOKAH_MODEL v2.0
        </span>
      </motion.div>
    </div>
  );
}
