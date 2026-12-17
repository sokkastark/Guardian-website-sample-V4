/**
 * Smooth-scrolls to a DOM element by ID while compensating for the fixed header.
 */
export function scrollToSection(id, { offset = 90 } = {}) {
  if (!id) return false;
  const element = document.getElementById(id);
  if (!element) return false;
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, elementPosition - offset),
    behavior: 'smooth'
  });
  return true;
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Handles clicking an overview/section <Link> when the user is already on
 * the target page so same-route clicks always scroll to the top or section.
 */
export function handleInPageLinkClick(event, currentPathname, currentHash, targetPath, { updateHistory = false, delay = 0 } = {}) {
  const [rawBase, targetHash] = targetPath.split('#');
  const currentNorm = currentPathname.replace(/\/$/, '') || '/';
  const targetNorm = rawBase.split('?')[0].replace(/\/$/, '') || '/';

  if (currentNorm !== targetNorm) return;

  if (targetHash) {
    if (updateHistory) {
      event.preventDefault();
      if (scrollToSection(targetHash)) {
        window.history.pushState(null, '', `${targetNorm}#${targetHash}`);
      }
    } else if (delay > 0) {
      setTimeout(() => scrollToSection(targetHash), delay);
    } else {
      scrollToSection(targetHash);
    }
    return;
  }

  if (!currentHash) {
    event.preventDefault();
    scrollToTop();
  }
}
