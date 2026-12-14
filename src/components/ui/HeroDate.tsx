import type { ReactNode } from "react";

interface HeroDateProps {
  children: ReactNode;
}

/** Fecha destacada del hero, con la letra de «sueños» y un degradado. */
export function HeroDate({ children }: HeroDateProps) {
  return <span className="hero-date">{children}</span>;
}
