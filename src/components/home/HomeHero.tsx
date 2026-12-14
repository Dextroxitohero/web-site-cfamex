"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type UIEvent } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { HeroDate } from "@/components/ui/HeroDate";

const EASE = [0.23, 1, 0.32, 1] as const;
const SLIDE_MS = 7000;

const SLIDES = [
  {
    id: "idiomas",
    label: "Cursos de idiomas",
    background: "bg-[#fdecf7]",
    image: "/images/home/hero_1_XL.png",
    alt: "Estudiante con audífonos sostiene una tableta frente a su escritorio.",
    width: 3344,
    height: 1882,
  },
  {
    id: "enero",
    label: "Cursos de enero",
    background: "bg-[#e9f1fc]",
    image: "/images/home/hero_2_XL.jpg",
    alt: "Megáfono, calendario del 11 de enero de 2027 e idiomas: inglés, chino, alemán y francés.",
    width: 3344,
    height: 1882,
  },
] as const;

export function HomeHero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const programmatic = useRef(false);
  const slide = SLIDES[index];

  const syncFromScroller = useCallback((scroller: HTMLDivElement) => {
    if (scroller.clientWidth === 0) return;
    const next = Math.min(
      SLIDES.length - 1,
      Math.max(0, Math.round(scroller.scrollLeft / scroller.clientWidth)),
    );
    setIndex((current) => (current === next ? current : next));
  }, []);

  const go = useCallback((next: number) => {
    const target = (next + SLIDES.length) % SLIDES.length;
    const scroller = scrollerRef.current;
    setIndex(target);
    if (!scroller) return;
    programmatic.current = true;
    scroller.scrollTo({
      left: target * scroller.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
    window.setTimeout(() => {
      programmatic.current = false;
    }, reduce ? 0 : 700);
  }, [reduce]);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      go(index + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [reduce, paused, index, go]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE },
        };

  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    if (programmatic.current) return;
    syncFromScroller(event.currentTarget);
  };

  const onTouchPause = (event: PointerEvent<HTMLElement>, nextPaused: boolean) => {
    if (event.pointerType === "touch") setPaused(nextPaused);
  };

  return (
    <section
      className={`relative w-full ${slide.background} pt-10 sm:pt-6 lg:pt-0`}
      aria-roledescription="carrusel"
      aria-label="Presentación del inicio"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onPointerDown={(event) => onTouchPause(event, true)}
      onPointerUp={(event) => onTouchPause(event, false)}
      onPointerCancel={(event) => onTouchPause(event, false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="hero-stage">
        <div className="hero-frame">
          <div
            ref={scrollerRef}
            className="hero-scroller"
            onScroll={onScroll}
          >
            {SLIDES.map((item, itemIndex) => {
              const enero = item.id === "enero";
              const selected = itemIndex === index;
              return (
                <div
                  key={item.id}
                  className={`hero-slide ${item.background}`}
                  aria-hidden={selected ? undefined : true}
                  inert={selected ? undefined : true}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    priority={itemIndex === 0}
                    sizes="100vw"
                    className="block h-auto w-full"
                  />
                  <div className="hero-copy">
                    <motion.div {...rise(0)}>
                      <HandwrittenLabel>
                        {enero ? "Inscripciones enero 2027" : "Cursos de idiomas"}
                      </HandwrittenLabel>
                    </motion.div>
                    {enero ? (
                      <motion.h1
                        id={selected ? "inicio-titulo" : undefined}
                        className="hero-title hero-title--enero"
                        {...rise(0.08)}
                      >
                        Nuevos cursos
                        <br />
                        abren este
                        <br />
                        <HeroDate>11 de enero</HeroDate>
                      </motion.h1>
                    ) : (
                      <motion.h1
                        id={selected ? "inicio-titulo" : undefined}
                        className="hero-title"
                        {...rise(0.08)}
                      >
                        Aprende un idioma,
                        <br />
                        abre tus <span className="hero-dreams">sueños</span>
                      </motion.h1>
                    )}
                    <motion.p className={enero ? "hero-lead hero-lead--enero" : "hero-lead"} {...rise(0.16)}>
                      {enero
                        ? "Comienza el año aprendiendo con nuestros nuevos cursos de inglés, chino, alemán y francés. Prepárate para abrir nuevas oportunidades."
                        : "Inglés, alemán, francés, italiano y chino mandarín para conectar con el mundo y abrir nuevas oportunidades."}
                    </motion.p>
                    <motion.div className="hero-cta-wrap" {...rise(0.24)}>
                      <Link href="/cursos" className="hero-cta btn-soft">
                        Ver cursos
                        <FiArrowRight aria-hidden="true" className="hero-icon" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="hero-arrow hero-arrow--prev"
              aria-label="Diapositiva anterior"
              onClick={() => go(index - 1)}
            >
              <FiArrowLeft aria-hidden="true" className="hero-icon" />
            </button>
            <div className="hero-dots" role="tablist" aria-label="Diapositivas del inicio">
              {SLIDES.map((item, itemIndex) => {
                const selected = itemIndex === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={item.label}
                    className="hero-dot"
                    onClick={() => go(itemIndex)}
                  >
                    {selected ? (
                      <motion.span
                        layoutId={reduce ? undefined : "hero-dot-pill"}
                        className="hero-dot-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : (
                      <span className="hero-dot-mark" />
                    )}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="hero-arrow hero-arrow--next"
              aria-label="Diapositiva siguiente"
              onClick={() => go(index + 1)}
            >
              <FiArrowRight aria-hidden="true" className="hero-icon" />
            </button>
            <p className="sr-only" aria-live="polite">
              {slide.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
