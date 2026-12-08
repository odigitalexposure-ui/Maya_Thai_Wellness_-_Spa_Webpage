import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const DARK_SECTION_SELECTORS = ['#home', '#services', 'footer'];
const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, [role="button"], label';

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );

  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let isOverDark = true;
    let frameId = null;

    const checkBackgroundTone = (y) => {
      return DARK_SECTION_SELECTORS.some((sel) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return y >= rect.top && y <= rect.bottom;
      });
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;
      isOverDark = checkBackgroundTone(mouseY);

      const target = e.target;
      isHovering = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const ringEl = ringRef.current;
      const dotEl = dotRef.current;

      if (ringEl && dotEl) {
        const opacity = isVisible ? '1' : '0';
        const ringScale = isPressed ? 0.82 : isHovering ? 1.55 : 1;
        const dotScale = isPressed ? 1.35 : isHovering ? 0.65 : 1;

        ringEl.style.opacity = opacity;
        dotEl.style.opacity = opacity;

        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        dotEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;

        if (isOverDark) {
          ringEl.style.borderColor = isHovering
            ? 'rgba(228, 212, 164, 0.95)'
            : 'rgba(200, 169, 106, 0.75)';
          ringEl.style.backgroundColor = isHovering
            ? 'rgba(200, 169, 106, 0.24)'
            : 'rgba(200, 169, 106, 0.12)';
          ringEl.style.boxShadow = '0 0 22px rgba(228, 212, 164, 0.25)';
          dotEl.style.backgroundColor = '#E4D4A4';
          dotEl.style.boxShadow = '0 0 10px rgba(228, 212, 164, 0.7)';
        } else {
          ringEl.style.borderColor = isHovering
            ? 'rgba(23, 59, 50, 0.9)'
            : 'rgba(23, 59, 50, 0.65)';
          ringEl.style.backgroundColor = isHovering
            ? 'rgba(200, 169, 106, 0.28)'
            : 'rgba(23, 59, 50, 0.1)';
          ringEl.style.boxShadow = '0 0 18px rgba(23, 59, 50, 0.16)';
          dotEl.style.backgroundColor = '#173B32';
          dotEl.style.boxShadow = '0 0 8px rgba(23, 59, 50, 0.35)';
        }
      }

      frameId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    frameId = window.requestAnimationFrame(render);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [shouldReduceMotion, enabled]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      {/* Outer Soft-Filled Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border transition-[background-color,border-color,box-shadow,opacity] duration-200 will-change-transform opacity-0"
      />
      {/* Inner Core Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full transition-[background-color,box-shadow,opacity] duration-200 will-change-transform opacity-0"
      />
    </div>
  );
}
