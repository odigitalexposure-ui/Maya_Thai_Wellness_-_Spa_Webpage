import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const DARK_SECTION_SELECTORS = ['#home', '#services', 'footer'];

function createParticle(width, height, randomY = true) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    vx: 0,
    vy: 0,
    size: 5.5 + Math.random() * 6.5,
    speedY: 0.35 + Math.random() * 0.65,
    swayAmp: 0.35 + Math.random() * 0.55,
    swayFreq: 0.008 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.015,
    opacity: 0.26 + Math.random() * 0.36,
    toneOffset: Math.random(),
    isTrail: false,
    life: 1,
  };
}

function createTrailFeather(x, y, vx, vy) {
  return {
    x: x + (Math.random() - 0.5) * 10,
    y: y + (Math.random() - 0.5) * 10,
    vx: vx * 0.14 + (Math.random() - 0.5) * 0.6,
    vy: vy * 0.14 + 0.35 + Math.random() * 0.4,
    size: 4 + Math.random() * 3.5,
    speedY: 0.25,
    swayAmp: 0.2,
    swayFreq: 0.02,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.05,
    opacity: 0.55,
    toneOffset: Math.random(),
    isTrail: true,
    life: 1,
  };
}

function drawFeather(ctx, p, isOverDark) {
  const alpha = p.isTrail ? p.opacity * p.life : p.opacity;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = alpha;

  // Dual-tone palette: light Champagne Gold / Ivory on dark backgrounds,
  // Deep Forest Green / Warm Bronze on light backgrounds
  const color = isOverDark
    ? p.toneOffset > 0.45
      ? '#E4D4A4'
      : '#F7F2E8'
    : p.toneOffset > 0.45
      ? '#173B32'
      : '#8C6D32';

  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  const s = p.size;

  // Graceful curved feather vane with subtle side notch
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.quadraticCurveTo(s * 0.52, -s * 0.35, s * 0.42, s * 0.05);
  ctx.lineTo(s * 0.2, s * 0.14);
  ctx.lineTo(s * 0.36, s * 0.28);
  ctx.quadraticCurveTo(s * 0.22, s * 0.72, 0, s * 0.92);
  ctx.quadraticCurveTo(-s * 0.28, s * 0.65, -s * 0.38, s * 0.12);
  ctx.lineTo(-s * 0.18, s * 0.02);
  ctx.lineTo(-s * 0.4, -s * 0.12);
  ctx.quadraticCurveTo(-s * 0.44, -s * 0.55, 0, -s);
  ctx.closePath();
  ctx.fill();

  // Delicate central quill shaft extending slightly at base
  ctx.lineWidth = Math.max(0.7, s * 0.08);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.78);
  ctx.quadraticCurveTo(s * 0.08, s * 0.15, -s * 0.04, s * 1.18);
  ctx.stroke();

  ctx.restore();
}

export default function AmbientDrift() {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let darkBands = [];

    const pointer = { x: -999, y: -999, prevX: -999, prevY: -999, active: false };
    const trailParticles = [];

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const measureDarkSections = () => {
      darkBands = DARK_SECTION_SELECTORS.map((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom };
      }).filter(Boolean);
    };

    const onPointerMove = (e) => {
      const vx = pointer.active ? e.clientX - pointer.x : 0;
      const vy = pointer.active ? e.clientY - pointer.y : 0;
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const speed = Math.hypot(vx, vy);
      if (speed > 4 && trailParticles.length < 28 && Math.random() > 0.45) {
        trailParticles.push(createTrailFeather(pointer.x, pointer.y, vx, vy));
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    updateCanvasSize();
    measureDarkSections();

    const particleCount = width < 640 ? 40 : width < 1024 ? 64 : 92;
    const particles = Array.from({ length: particleCount }, () =>
      createParticle(width, height, true)
    );

    let frame = 0;
    const render = () => {
      frame += 1;
      if (frame % 4 === 0) {
        measureDarkSections();
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw ambient drifting feathers with gentle cursor breeze interaction
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 115;

          if (dist > 1 && dist < radius) {
            const force = (1 - dist / radius) * 0.42;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force * 0.65;
            p.rotation += 0.03 * (1 - dist / radius);
          }
        }

        p.vx *= 0.94;
        p.vy *= 0.94;

        p.y += p.speedY + p.vy;
        p.x += Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp + p.vx;
        p.rotation += p.rotSpeed;

        if (p.y > height + 22) {
          particles[i] = createParticle(width, height, false);
          continue;
        }
        if (p.x > width + 18) p.x = -18;
        if (p.x < -18) p.x = width + 18;

        const isOverDark = darkBands.some((b) => p.y >= b.top && p.y <= b.bottom);
        drawFeather(ctx, p, isOverDark);
      }

      // Update & draw cursor-emitted micro-feathers
      for (let i = trailParticles.length - 1; i >= 0; i -= 1) {
        const tp = trailParticles[i];
        tp.x += tp.vx;
        tp.y += tp.vy + tp.speedY;
        tp.vx *= 0.96;
        tp.vy *= 0.96;
        tp.rotation += tp.rotSpeed;
        tp.life -= 0.025;

        if (tp.life <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }

        const isOverDark = darkBands.some((b) => tp.y >= b.top && tp.y <= b.bottom);
        drawFeather(ctx, tp, isOverDark);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    window.addEventListener('resize', updateCanvasSize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateCanvasSize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
