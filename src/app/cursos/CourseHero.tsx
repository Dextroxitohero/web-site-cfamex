"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { courses } from "./courses";
import styles from "./CourseHero.module.css";

const count = courses.length;
const number = (n: number) => String(n).padStart(2, "0");
const wrap = (n: number) => ((n % count) + count) % count;

export function CourseHero() {
  const [position, setPosition] = useState(0);
  const index = wrap(position);
  const [direction, setDirection] = useState(0);
  const reducedMotion = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [warm, setWarm] = useState<number[]>([0]);
  const current = courses[index];
  const subject = encodeURIComponent("Información sobre el curso de " + current.course);
  const backgrounds = warm.includes(index) ? warm : [...warm, index];

  useEffect(() => {
    const neighbors = [wrap(index - 1), wrap(index + 1)];
    const warmNeighbors = () => {
      setWarm((currentIds) => {
        const missing = neighbors.filter((item) => !currentIds.includes(item));
        return missing.length ? [...currentIds, ...missing] : currentIds;
      });
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warmNeighbors, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(warmNeighbors, 600);
    return () => window.clearTimeout(id);
  }, [index]);

  function select(next: number) {
    const forward = wrap(next - index);
    if (!forward) return;
    const offset = forward > count / 2 ? forward - count : forward;
    setDirection(Math.sign(offset));
    setPosition(position + offset);
  }

  return (
    <section
      className={styles.hero}
      aria-label="Cursos de idiomas"
      aria-roledescription="carrusel"
      onTouchStart={({ touches }) => {
        const touch = touches[0];
        start.current = touches.length === 1 && !dialog.current?.open
          ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={({ changedTouches }) => {
        if (!start.current) return;
        const dx = changedTouches[0].clientX - start.current.x;
        const dy = changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1));
      }}
      onKeyDown={(event) => {
        if (dialog.current?.open || event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          select(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className={styles.backdrop} aria-hidden="true">
        {backgrounds.map((i) => {
          const item = courses[i];
          const active = i === index;
          return (
            <Image key={item.background} fill alt="" src={`/images/courses/${item.background}.webp`}
              sizes="(max-width: 700px) 115vw, 100vw" fetchPriority={active ? "high" : "low"}
              loading="eager" data-active={active}
              style={{ objectPosition: item.position + " top" }} />
          );
        })}
      </div>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <div aria-live="polite" aria-atomic="true">
            <div key={current.lang} className={styles.intro}>
              <h1>
                Aprende{" "}
                <span className="hero-dreams">
                  <span className={styles.languageText}>{current.language.toLowerCase()}</span>
                  <MarkerUnderline className="hero-marker" gradientId="course-marker-gradient" />
                </span>
              </h1>
              <p>{current.description}</p>
            </div>
          </div>
          <button className={`${styles.courseCta} hero-cta hero-cta-primary btn-soft`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            Conoce el curso <FiArrowRight aria-hidden="true" className="hero-icon" />
          </button>
        </div>

        <div className={styles.browser}>
          <div className={styles.track} role="group" aria-label="Seleccionar idioma">
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
            {Array.from({ length: count }, (_, slot) => {
              const offset = slot - Math.floor(count / 2);
              const next = (index + offset + count) % count;
              const item = courses[next];
              return (
                <motion.button key={position + offset} layout={reducedMotion ? false : "position"}
                  initial={reducedMotion ? false : "enter"} animate="visible" exit="leave" custom={direction}
                  variants={{
                    enter: (dir: number) => ({ x: dir * 100 + "%", opacity: 0 }),
                    visible: { x: 0, opacity: offset === 0 ? 1 : 0.75 },
                    leave: (dir: number) => ({ x: -dir * 100 + "%", opacity: 0, pointerEvents: "none" }),
                  }}
                  transition={{ duration: reducedMotion ? 0 : .55, ease: [.22, 1, .36, 1] }}
                  className={styles.card} onClick={() => select(index + offset)}
                  aria-pressed={offset === 0} tabIndex={offset === 0 ? 0 : -1}
                  aria-label={`Mostrar ${item.course}`}>
                  <Image key={item.card} src={`/images/courses/cards/${item.card}.webp`} alt="" fill
                    sizes="(max-width: 896px) min(52vw, 16.5rem), 19vw"
                    fetchPriority={offset === 0 ? "high" : "low"}
                    loading={Math.abs(offset) > 1 ? "lazy" : "eager"} draggable={false} />
                  <motion.span className={styles.caption} variants={{ visible: { opacity: 1 }, leave: { opacity: 0, transition: { duration: 0 } } }}>
                    <strong>{item.language}</strong>
                  </motion.span>
                </motion.button>
              );
            })}
            </AnimatePresence>
          </div>
          <div className={styles.controls}>
            <button type="button" className="hero-arrow hero-arrow--prev" aria-label="Idioma anterior" onClick={() => select(index - 1)}>
              <FiArrowLeft aria-hidden="true" className="hero-icon" />
            </button>
            <button type="button" className="hero-arrow hero-arrow--next" aria-label="Idioma siguiente" onClick={() => select(index + 1)}>
              <FiArrowRight aria-hidden="true" className="hero-icon" />
            </button>
            <div className={styles.progress} aria-hidden="true">
              <div style={{ width: `${100 * (index + 1) / count}%` }} />
            </div>
            <span className={styles.counter}>{number(index + 1)} <small>/ {number(count)}</small></span>
          </div>
        </div>
      </div>

      <dialog className={styles.dialog} ref={dialog} aria-labelledby="curso-titulo">
        <form method="dialog"><button aria-label="Cerrar"><FiX /></button></form>
        <h2 id="curso-titulo">Curso de {current.course}</h2>
        <p>{current.description}</p>
        <blockquote>
          <strong lang={current.lang}>{current.phrase}</strong>
          {current.translation}
        </blockquote>
        <a className={styles.cta} href={`mailto:controlescolar@cfamex.com?subject=${subject}`}>
          Pedir información <FiArrowUpRight aria-hidden="true" />
        </a>
      </dialog>
    </section>
  );
}
