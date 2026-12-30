import { useState, useEffect, useCallback } from 'react';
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

/**
 * Derives the active tab index from the current URL hash while still allowing
 * manual tab clicks and auto-rotation overrides without calling setState during render.
 */
export function useHashTab(hash, resolveTab, defaultTab = 0) {
  const [override, setOverride] = useState(null);
  const hashTab = hash ? resolveTab(hash.slice(1)) : null;
  const derivedTab = hashTab !== null && hashTab !== undefined ? hashTab : defaultTab;
  const activeTab = override && override.hash === hash ? override.tab : derivedTab;

  const setActiveTab = useCallback(
    (nextOrUpdater) => {
      setOverride((prev) => {
        const current = prev && prev.hash === hash ? prev.tab : derivedTab;
        const next =
          typeof nextOrUpdater === 'function' ? nextOrUpdater(current) : nextOrUpdater;
        return { hash, tab: next };
      });
    },
    [hash, derivedTab]
  );

  return [activeTab, setActiveTab];
}
