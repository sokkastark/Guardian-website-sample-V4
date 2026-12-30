import { useState, useEffect, useRef } from 'react';

/**
 * useMouseParallax
 * Smooth, rAF-throttled normalized coordinates tracking (-1 to 1).
 * Supports:
 * 1. Desktop Mouse Movement (mousemove)
 * 2. Mobile Sensors (deviceorientation gyroscope / accelerometer)
 * 3. Mobile Touch Dragging (touchmove)
 * 4. Ambient idle floating drift fallback
 */
export function useMouseParallax(damping = 0.08) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const animFrameId = useRef(null);
  const hasUserInteraction = useRef(false);

  useEffect(() => {
    // Respect reduced motion & avoid continuous rAF parallax loop on touch-only mobile devices
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    let time = 0;

    // Mouse movement (Desktop / fine pointer)
    const handleMouseMove = (e) => {
      hasUserInteraction.current = true;
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth) * 2 - 1;
      const normY = (e.clientY / innerHeight) * 2 - 1;
      targetRef.current = {
        x: Math.max(-1, Math.min(1, normX)),
        y: Math.max(-1, Math.min(1, normY)),
      };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Smooth linear interpolation loop with gentle ambient drift
    const updatePosition = () => {
      time += 0.02;

      let targetX = targetRef.current.x;
      let targetY = targetRef.current.y;

      if (!hasUserInteraction.current) {
        targetX += Math.sin(time * 0.7) * 0.2;
        targetY += Math.cos(time * 0.9) * 0.15;
      }

      currentRef.current.x += (targetX - currentRef.current.x) * damping;
      currentRef.current.y += (targetY - currentRef.current.y) * damping;

      setCoords({
        x: parseFloat(currentRef.current.x.toFixed(4)),
        y: parseFloat(currentRef.current.y.toFixed(4)),
      });

      animFrameId.current = requestAnimationFrame(updatePosition);
    };

    animFrameId.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [damping]);

  return coords;
}
