"use client";

import { useEffect, useRef, useState } from "react";

type TaglineRevealProps = {
  lines: string[];
};

export function TaglineReveal({ lines }: TaglineRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<Set<number>>(new Set());
  const lineKey = lines.join(" ");

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const spans = Array.from(node.querySelectorAll<HTMLElement>("[data-word]"));
    if (spans.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(new Set(spans.map((_, index) => index)));
      return;
    }

    // Words already inside the reading band stay at full colour from the first frame.
    const initial = new Set<number>();
    spans.forEach((span, index) => {
      const rect = span.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.62) initial.add(index);
    });
    setActive(initial);
    setReady(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.word);
          setActive((current) => {
            if (current.has(index)) return current;
            const next = new Set(current);
            next.add(index);
            return next;
          });
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 },
    );

    spans.forEach((span) => {
      if (!initial.has(Number(span.dataset.word))) observer.observe(span);
    });

    return () => observer.disconnect();
  }, [lineKey]);

  let wordIndex = 0;

  return (
    <p ref={containerRef} className="tagline heading-3" data-ready={ready ? "true" : "false"}>
      {lines.map((line) => (
        <span className="tagline-line" key={line}>
          {line.split(" ").map((word, indexInLine, words) => {
            const index = wordIndex;
            wordIndex += 1;
            return (
              <span key={`${word}-${index}`}>
                <span data-word={index} className={`tagline-word${active.has(index) ? " is-active" : ""}`}>
                  {word}
                </span>
                {indexInLine < words.length - 1 ? " " : null}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}
