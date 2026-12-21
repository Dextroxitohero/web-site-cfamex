"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type UIEvent } from "react";
import { FiArrowRight } from "react-icons/fi";
import { HeroControls } from "@/components/ui/HeroControls";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { HeroDate } from "@/components/ui/HeroDate";
import { AnnouncementArtwork, PlatformArtwork, StudentArtwork } from "./HeroArtwork";

const EASE = [0.23, 1, 0.32, 1] as const;
const SLIDE_MS = 7000;

const SLIDES = [
  {
    id: "idiomas",
    label: "Cursos de idiomas",
    description: "Inglés, alemán, francés, italiano y chino mandarín para conectar con el mundo y abrir nuevas oportunidades.",
  },
  {
    id: "enero",
    label: "Cursos de enero",
    heading: "Inscripciones enero 2027",
    description: "Comienza el año con nuestros cursos de inglés, chino, alemán, francés e italiano.",
  },
  {
    id: "plataforma",
    label: "Nuestra plataforma",
    description: "Entra a tus clases en vivo, entrega tareas y consulta tu progreso desde la plataforma de CFA MEX.",
  },
] as const;

export function HomeHero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const programmatic = useRef(false);
  const scrollTimer = useRef<number | undefined>(undefined);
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
    window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => {
      programmatic.current = false;
    }, reduce ? 0 : 700);
  }, [reduce]);

  useEffect(() => () => window.clearTimeout(scrollTimer.current), []);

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
      className="hero-frame"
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
      <div
        ref={scrollerRef}
        className="hero-scroller"
        onScroll={onScroll}
      >
        {SLIDES.map((item, itemIndex) => {
          const enero = item.id === "enero";
          const platform = item.id === "plataforma";
          const selected = itemIndex === index;
          return (
            <div
              key={item.id}
              className={`hero-slide hero-slide--${item.id}`}
              aria-hidden={selected ? undefined : true}
              inert={selected ? undefined : true}
            >
              <div className="hero-copy">
                <motion.div {...rise(0)}>
                  <HandwrittenLabel>
                    {enero ? item.heading : item.label}
                    <MarkerUnderline className="hero-marker" />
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
                ) : platform ? (
                  <motion.h1 id={selected ? "inicio-titulo" : undefined} className="hero-title" {...rise(0.08)}>
                    Tus clases en<br />
                    <span className="hero-dreams">un solo lugar<MarkerUnderline className="hero-marker" /></span>
                  </motion.h1>
                ) : (
                  <motion.h1
                    id={selected ? "inicio-titulo" : undefined}
                    className="hero-title"
                    {...rise(0.08)}
                  >
                    Aprende un idioma, <br className="hero-break" />
                    abre <span className="whitespace-nowrap">tus <span className="hero-dreams">sueños<MarkerUnderline className="hero-marker" /></span></span>
                  </motion.h1>
                )}
                <motion.p className={enero ? "hero-lead hero-lead--enero" : "hero-lead"} {...rise(0.16)}>
                  {item.description}
                </motion.p>
                {enero && <AnnouncementArtwork />}
                <motion.div className="hero-cta-wrap" {...rise(0.24)}>
                  <Link href={platform ? "/cursos#plataforma-cursos" : "/cursos"} className="hero-cta hero-cta-primary btn-soft">
                    {platform ? "Explorar plataforma" : "Ver cursos"}
                    <FiArrowRight aria-hidden="true" className="hero-icon" />
                  </Link>
                </motion.div>
              </div>
              {item.id === "idiomas" && <StudentArtwork />}
              {platform && <div className="hero-dashboard-space"><PlatformArtwork /></div>}
            </div>
          );
        })}
      </div>
      <HeroControls
        labels={SLIDES.map((item) => item.label)}
        index={index}
        onSelect={go}
        groupLabel="Diapositivas del inicio"
        previousLabel="Diapositiva anterior"
        nextLabel="Diapositiva siguiente"
      />
      <p className="sr-only" aria-live="polite">
        {slide.label}
      </p>
    </section>
  );
}
