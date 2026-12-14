import { Kalam } from "next/font/google";
import type { ReactNode } from "react";

const kalam = Kalam({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

interface HandwrittenNoteProps {
  children: ReactNode;
  className?: string;
}

/** Nota manuscrita flotante, pensada para ir sobre fondos de color. */
export function HandwrittenNote({ children, className = "" }: HandwrittenNoteProps) {
  return <span className={`${kalam.className} handwritten-note ${className}`}>{children}</span>;
}
