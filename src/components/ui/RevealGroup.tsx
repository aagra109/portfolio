"use client";

import type { ReactNode } from "react";

function observeCards(group: HTMLDivElement) {
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  // Leave cards already on screen at hydration visible without replaying their entrance.
  const offscreen = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) {
        offscreen.add(target);
        continue;
      }

      observer.unobserve(target);
      if (offscreen.delete(target)) {
        target.setAttribute("data-revealed", "");
      }
    }
  });

  for (const card of group.children) {
    observer.observe(card);
  }
  return () => observer.disconnect();
}

type RevealGroupProps = {
  className: string;
  children: ReactNode;
};

export default function RevealGroup({ className, children }: RevealGroupProps) {
  return (
    <div ref={observeCards} className={className}>
      {children}
    </div>
  );
}
