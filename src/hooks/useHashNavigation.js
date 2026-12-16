import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../utils/scroll';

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
      const targetId =
        (document.getElementById(rawHash) && rawHash) ||
        (document.getElementById(mappedId) && mappedId) ||
        (stageId && document.getElementById(stageId) && stageId) ||
        fallbackId;
      return scrollToSection(targetId, { offset });
    };

    if (fallbackId && scrollToTarget()) return;

    const timer = setTimeout(scrollToTarget, delay);
    return () => clearTimeout(timer);
  }, [hash, pathname, aliasMap, stageMap, fallbackId, offset, delay]);

  return hash;
}
