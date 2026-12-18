import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface HeroControlsProps {
  labels: readonly string[];
  index: number;
  onSelect: (index: number) => void;
  groupLabel: string;
  previousLabel: string;
  nextLabel: string;
}

export function HeroControls({
  labels, index, onSelect, groupLabel, previousLabel, nextLabel,
}: HeroControlsProps) {
  const reduce = useReducedMotion();
  const pillId = useId();

  return (
    <div className="hero-controls">
      <button
        type="button"
        className="hero-arrow hero-arrow--prev"
        aria-label={previousLabel}
        onClick={() => onSelect(index - 1)}
      >
        <FiArrowLeft aria-hidden="true" className="hero-icon" />
      </button>
      <div className="hero-dots" role="group" aria-label={groupLabel}>
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === index}
            aria-label={label}
            className="hero-dot"
            onClick={() => onSelect(i)}
          >
            {i === index ? (
              <motion.span
                layoutId={reduce ? undefined : pillId}
                className="hero-dot-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : (
              <span className="hero-dot-mark" />
            )}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="hero-arrow hero-arrow--next"
        aria-label={nextLabel}
        onClick={() => onSelect(index + 1)}
      >
        <FiArrowRight aria-hidden="true" className="hero-icon" />
      </button>
    </div>
  );
}
