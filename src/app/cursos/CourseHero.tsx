"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { courses } from "./courses";
import styles from "./CourseHero.module.css";

const count = courses.length;
const number = (n: number) => String(n).padStart(2, "0");

export function CourseHero() {
  const [position, setPosition] = useState(0);
  const index = ((position % count) + count) % count;
  const [direction, setDirection] = useState(0);
  const reducedMotion = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = courses[index];
  const subject = encodeURIComponent("Información sobre el curso de " + current.course);

  function select(next: number) {
    setDirection(next < index ? -1 : 1);
    setPosition(position + next - index);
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
        {courses.map((item, i) => (
          <Image key={item.background} fill alt="" src={`/images/courses/${item.background}.webp`}
            sizes="(max-width: 700px) 115vw, 100vw" fetchPriority={i === 0 ? "high" : "low"}
            loading={i === 0 ? "eager" : "lazy"} data-active={i === index}
            style={{ objectPosition: item.position + " top" }} />
        ))}
      </div>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <div aria-live="polite" aria-atomic="true">
            <div key={current.lang} className={styles.intro}>
              <h1>{current.language}<MarkerUnderline className={styles.marker} /></h1>
              <p>{current.description}</p>
            </div>
          </div>
          <button className={styles.cta} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            Explorar curso <FiArrowUpRight aria-hidden="true" />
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
                    visible: { x: 0, opacity: 1 },
                    leave: (dir: number) => ({ x: -dir * 100 + "%", opacity: 0, pointerEvents: "none" }),
                  }}
                  transition={{ duration: reducedMotion ? 0 : .55, ease: [.22, 1, .36, 1] }}
                  className={styles.card} onClick={() => select(index + offset)}
                  aria-pressed={offset === 0} tabIndex={offset === 0 ? 0 : -1}
                  aria-label={`Mostrar ${item.course}`}>
                  <Image key={item.card} src={`/images/courses/cards/${item.card}.webp`} alt="" fill
                    sizes="(max-width: 896px) 44vw, 16vw" loading="eager" draggable={false} />
                  <motion.span className={styles.caption} variants={{ visible: { opacity: 1 }, leave: { opacity: 0, transition: { duration: 0 } } }}>
                    {offset !== 0 && <strong>{item.language}</strong>}
                  </motion.span>
                </motion.button>
              );
            })}
            </AnimatePresence>
          </div>
          <div className={styles.controls}>
            <button aria-label="Idioma anterior" onClick={() => select(index - 1)}><FiArrowLeft /></button>
            <button aria-label="Idioma siguiente" onClick={() => select(index + 1)}><FiArrowRight /></button>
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
