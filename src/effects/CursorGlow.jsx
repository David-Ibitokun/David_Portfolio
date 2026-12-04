import { useEffect, useRef, useState } from 'react';

const ENABLED_QUERY =
  '(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

const GLOW_SIZE = 288;
const DOT_SIZE = 10;
const GLOW_MAX_OPACITY = 0.12;
const DOT_MAX_OPACITY = 0.9;

const TRAIL = 0.16; // Halo easing speed
const HOVER_SCALE = 2.4;
const HOVER_GLOW_SCALE = 1.6;
const SETTLE_THRESHOLD = 0.05;

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="submit"], input[type="button"], [data-cursor="pointer"]';

const isTextField = (target) =>
  target instanceof Element &&
  !!target.closest('input:not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]');

const isInteractive = (target) =>
  target instanceof Element && !!target.closest(INTERACTIVE_SELECTOR);

export default function CursorGlow() {
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(ENABLED_QUERY);
    const update = () => setEnabled(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const glowEl = glowRef.current;
    const dotEl = dotRef.current;
    if (!glowEl || !dotEl) return undefined;

    const pointer = { x: -200, y: -200 };
    const easedHalo = { x: -200, y: -200 };

    let initialized = false;
    let dotScale = 1;
    let targetDotScale = 1;
    let glowScale = 1;
    let targetGlowScale = 1;
    let alpha = 0;
    let targetAlpha = 0;
    let fillOpacity = 1; // 1 = solid dot, 0 = hollow ring
    let targetFillOpacity = 1;
    let frame = null;

    const tick = () => {
      // Halo smooth lag
      easedHalo.x += (pointer.x - easedHalo.x) * TRAIL;
      easedHalo.y += (pointer.y - easedHalo.y) * TRAIL;

      // Pure JS interpolations for zero CSS-transition lag
      dotScale += (targetDotScale - dotScale) * 0.25;
      glowScale += (targetGlowScale - glowScale) * 0.18;
      alpha += (targetAlpha - alpha) * 0.2;
      fillOpacity += (targetFillOpacity - fillOpacity) * 0.25;

      // Update dot transform & visual attributes directly in loop
      dotEl.style.transform = `translate3d(${pointer.x.toFixed(2)}px, ${pointer.y.toFixed(2)}px, 0) scale(${dotScale.toFixed(3)})`;
      dotEl.style.opacity = (alpha * DOT_MAX_OPACITY).toFixed(3);
      dotEl.style.backgroundColor = `rgba(255, 255, 255, ${fillOpacity.toFixed(3)})`;

      // Update halo transform & opacity
      glowEl.style.transform = `translate3d(${easedHalo.x.toFixed(2)}px, ${easedHalo.y.toFixed(2)}px, 0) scale(${glowScale.toFixed(3)})`;
      glowEl.style.opacity = (alpha * GLOW_MAX_OPACITY).toFixed(3);

      const settled =
        Math.abs(pointer.x - easedHalo.x) < SETTLE_THRESHOLD &&
        Math.abs(pointer.y - easedHalo.y) < SETTLE_THRESHOLD &&
        Math.abs(targetDotScale - dotScale) < 0.001 &&
        Math.abs(targetGlowScale - glowScale) < 0.001 &&
        Math.abs(targetAlpha - alpha) < 0.001 &&
        Math.abs(targetFillOpacity - fillOpacity) < 0.001;

      if (settled) {
        frame = null;
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    const updateHoverState = (target) => {
      if (isTextField(target)) {
        targetAlpha = 0.3;
        targetDotScale = 0.5;
        targetGlowScale = 1;
        targetFillOpacity = 1;
      } else if (isInteractive(target)) {
        targetAlpha = 1;
        targetDotScale = HOVER_SCALE;
        targetGlowScale = HOVER_GLOW_SCALE;
        targetFillOpacity = 0; // Seamless transition to ring
      } else {
        targetAlpha = 1;
        targetDotScale = 1;
        targetGlowScale = 1;
        targetFillOpacity = 1;
      }
    };

    const handleMove = (event) => {
      // Instant position mutation
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!initialized) {
        easedHalo.x = pointer.x;
        easedHalo.y = pointer.y;
        initialized = true;
      }

      updateHoverState(event.target);
      
      // Render dot instantly at cursor position without waiting for next frame
      dotEl.style.transform = `translate3d(${pointer.x.toFixed(2)}px, ${pointer.y.toFixed(2)}px, 0) scale(${dotScale.toFixed(3)})`;
      
      start();
    };

    const handleDown = () => {
      targetDotScale = targetFillOpacity === 0 ? HOVER_SCALE * 0.85 : 1.35;
      start();
    };

    const handleUp = (event) => {
      updateHoverState(event.target);
      start();
    };

    const handleLeave = () => {
      targetAlpha = 0;
      start();
    };

    const handleEnter = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      updateHoverState(event.target);
      start();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    window.addEventListener('pointerenter', handleEnter, { passive: true });
    window.addEventListener('pointerleave', handleLeave, { passive: true });
    window.addEventListener('blur', handleLeave);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointerenter', handleEnter);
      window.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        *, *::before, *::after {
          cursor: none !important;
        }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none">
        {/* Glow halo */}
        <div
          ref={glowRef}
          className="fixed left-0 top-0 z-[70] rounded-full opacity-0 will-change-transform"
          style={{
            width: GLOW_SIZE,
            height: GLOW_SIZE,
            marginLeft: -GLOW_SIZE / 2,
            marginTop: -GLOW_SIZE / 2,
            background:
              'radial-gradient(circle, var(--color-primary-container, #3b82f6) 0%, transparent 62%)',
          }}
        />

        {/* Primary dot pointer */}
        <div
          ref={dotRef}
          className="fixed left-0 top-0 z-[70] rounded-full opacity-0 will-change-transform"
          style={{
            width: DOT_SIZE,
            height: DOT_SIZE,
            marginLeft: -DOT_SIZE / 2,
            marginTop: -DOT_SIZE / 2,
            border: '1.5px solid var(--color-primary-container, #ffffff)',
          }}
        />
      </div>
    </>
  );
}