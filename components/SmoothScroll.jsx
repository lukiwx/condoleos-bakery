"use client";

import { useEffect } from "react";

function canScrollElement(el, deltaY) {
  let node = el;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node instanceof HTMLElement) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      const isScrollable = overflowY === "auto" || overflowY === "scroll";
      if (isScrollable && node.scrollHeight > node.clientHeight) {
        const atTop = node.scrollTop <= 0 && deltaY < 0;
        const atBottom =
          node.scrollTop + node.clientHeight >= node.scrollHeight - 1 &&
          deltaY > 0;
        if (!atTop && !atBottom) {
          return true;
        }
      }
    }
    node = node.parentElement;
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = null;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    const animate = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.35) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        rafId = null;
        return;
      }

      currentY += diff * 0.065;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        currentY = window.scrollY;
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (canScrollElement(e.target, e.deltaY)) return;

      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = getMaxScroll();
      targetY = Math.min(maxScroll, Math.max(0, targetY + e.deltaY * 1.15));
      startAnimation();
    };

    const handleSync = (e) => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      const nextY = typeof e?.detail === "number" ? e.detail : window.scrollY;
      targetY = nextY;
      currentY = nextY;
    };

    const handleNativeScroll = () => {
      if (!isAnimating) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("smoothscroll:sync", handleSync);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("smoothscroll:sync", handleSync);
    };
  }, []);

  return null;
}
