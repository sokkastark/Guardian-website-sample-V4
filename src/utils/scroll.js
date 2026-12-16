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
