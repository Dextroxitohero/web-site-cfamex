"use client";

import Link from "next/link";
import { animate } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.scrollIntoView({ behavior: "instant" });
    return;
  }

  const start = window.scrollY;
  const distance = target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop);
  const events = new AbortController();
  const animation = animate(start, start + distance, {
    duration: Math.min(1.65, 0.9 + Math.abs(distance) / 4000),
    ease: [0.42, 0, 0.28, 1],
    onUpdate: (top) => window.scrollTo({ top, behavior: "instant" }),
    onComplete: () => events.abort(),
  });

  function cancel() {
    animation.stop();
    events.abort();
  }
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(event, cancel, { passive: true, signal: events.signal });
  }
  return cancel;
}

export function SectionLink({ href, label }: { href: string; label: string }) {
  const [path, id] = href.split("#");
  const pathname = usePathname();
  const pending = useRef(false);
  const stop = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (pending.current && location.pathname + location.hash === href) {
      stop.current = scrollToSection(id);
    }
    pending.current = false;
    return () => stop.current?.();
  }, [pathname, href, id]);

  return (
    <Link
      href={href}
      scroll={false}
      onNavigate={() => {
        stop.current?.();
        if (pathname === path) stop.current = scrollToSection(id);
        else pending.current = true;
      }}
    >
      {label}
    </Link>
  );
}
