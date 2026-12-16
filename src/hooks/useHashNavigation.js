import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Smooth-scrolls to a section matched by the current URL hash,
 * accounting for the fixed navigation header offset.
 */
export function useHashScroll({ aliasMap = null, stageMap = null, fallbackId = null, offset = 90, delay = 60 } = {}) {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const rawHash = hash.slice(1);
    const mappedId = aliasMap ? (aliasMap[rawHash] || rawHash) : rawHash;
    const stageId = stageMap ? stageMap[rawHash] : null;

    const scrollToTarget = () => {
      const el =
        document.getElementById(rawHash) ||
        document.getElementById(mappedId) ||
        (stageId ? document.getElementById(stageId) : null) ||
        (fallbackId ? document.getElementById(fallbackId) : null);

      if (!el) return false;
      const top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - offset);
      window.scrollTo({ top, behavior: 'smooth' });
      return true;
    };

    if (fallbackId && scrollToTarget()) return;

    const timer = setTimeout(scrollToTarget, delay);
    return () => clearTimeout(timer);
  }, [hash, pathname, aliasMap, stageMap, fallbackId, offset, delay]);

  return hash;
}
