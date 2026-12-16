import { useEffect } from 'react';

/**
 * Cycles a carousel/tab index on a fixed interval while not paused.
 */
export function useAutoRotate(isPaused, itemCount, setIndex, delayMs = 15000, resetToken = 0) {
  useEffect(() => {
    if (isPaused || itemCount <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % itemCount);
    }, delayMs);
    return () => clearInterval(timer);
  }, [isPaused, itemCount, setIndex, delayMs, resetToken]);
}
