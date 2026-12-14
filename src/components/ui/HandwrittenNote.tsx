import type { ReactNode } from "react";
import { kalam } from "./kalam";

interface HandwrittenNoteProps {
  children: ReactNode;
  className?: string;
}

/** Nota manuscrita flotante, pensada para ir sobre fondos de color. */
export function HandwrittenNote({ children, className = "" }: HandwrittenNoteProps) {
  return <span className={`${kalam.className} handwritten-note ${className}`}>{children}</span>;
}
