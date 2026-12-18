"use client";

import React, { useEffect, useRef, useState } from "react";

export default function SmoothTypewriter({
  text = "",
  wordDelay = 38,
  initialDelay = 0,
  className = "",
}) {
  const ref = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = String(text || "").split(" ");

  return (
    <span ref={ref} className={`inline ${className}`}>
      {words.map((word, idx) => {
        const delay = initialDelay + Math.min(idx * wordDelay, 1200);
        return (
          <React.Fragment key={`${idx}-${word}`}>
            <span
              style={{ transitionDelay: `${delay}ms` }}
              className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                triggered
                  ? "opacity-100 translate-y-0 blur-0"
                  : "opacity-0 translate-y-1.5 blur-[3px]"
              }`}
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </span>
  );
}
