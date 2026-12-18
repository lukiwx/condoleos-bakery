let activeScrollAnimation = null;

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function smoothScrollTo(e, href) {
  if (!href || !href.startsWith("#")) return;
  const targetId = href.slice(1);
  const el = document.getElementById(targetId);
  if (!el) return;

  e.preventDefault();

  if (activeScrollAnimation) {
    cancelAnimationFrame(activeScrollAnimation);
  }

  const headerOffset = 84;
  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - headerOffset
  );
  const distance = targetY - startY;
  const duration = Math.min(1150, Math.max(650, Math.abs(distance) * 0.6));
  let startTime = null;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutQuart(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeScrollAnimation = requestAnimationFrame(step);
    } else {
      activeScrollAnimation = null;
      window.dispatchEvent(
        new CustomEvent("smoothscroll:sync", { detail: targetY })
      );
    }
  };

  window.dispatchEvent(new CustomEvent("smoothscroll:sync", { detail: startY }));
  activeScrollAnimation = requestAnimationFrame(step);

  if (typeof window !== "undefined" && window.history?.replaceState) {
    window.history.replaceState(null, "", href);
  }
}
