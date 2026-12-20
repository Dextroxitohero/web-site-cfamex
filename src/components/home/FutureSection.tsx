"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import portrait from "../../../assets-source/home/future_portrait.png";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LuGlobe, LuGraduationCap, LuMonitorPlay } from "react-icons/lu";
import { inView, rise, stagger } from "./reveal";

const HIGHLIGHTS = [
  { icon: LuGlobe, label: ["6+", "Idiomas disponibles"] },
  { icon: LuGraduationCap, label: ["Profesores", "certificados"] },
  { icon: LuMonitorPlay, label: ["Clases en vivo", "y grabadas"] },
] as const;

function FeatureIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.15,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FEATURES = [
  {
    title: "Videos explicativos",
    text: "Accede a lecciones y repasa cada tema a tu ritmo.",
    icon: (
      <FeatureIcon>
        <path d="M18.2 15.2v17.6L33.4 24 18.2 15.2Z" {...stroke} />
      </FeatureIcon>
    ),
  },
  {
    title: "Chat en tiempo real",
    text: "Interactúa con tus compañeros y practica el idioma en vivo.",
    icon: (
      <FeatureIcon>
        <path
          d="M15 17.2c0-2.1 2.4-3.8 6.4-3.8h8.2c4 0 6.4 1.7 6.4 3.8v7.4c0 2.1-2.4 3.8-6.4 3.8H22.2L16.2 33v-4.2c-.8-.6-1.2-1.5-1.2-2.4v-9.2Z"
          {...stroke}
        />
        <circle cx="21.2" cy="21" r="1.15" fill="currentColor" />
        <circle cx="25.5" cy="21" r="1.15" fill="currentColor" />
        <circle cx="29.8" cy="21" r="1.15" fill="currentColor" />
      </FeatureIcon>
    ),
  },
  {
    title: "Tareas para reforzar",
    text: "Consolida tus conocimientos con ejercicios prácticos.",
    icon: (
      <FeatureIcon>
        <rect x="16" y="15.5" width="16" height="18.5" rx="2.4" {...stroke} />
        <path d="M20.2 15.6V14a2 2 0 0 1 2-1.8h3.6a2 2 0 0 1 2 1.8v1.6" {...stroke} />
        <path d="m20.4 23.2 1.7 1.7 3.6-3.8M20.4 29.1l1.7 1.7 3.6-3.8" {...stroke} />
      </FeatureIcon>
    ),
  },
  {
    title: "Clases en vivo",
    text: "Aprende con maestros certificados en sesiones en tiempo real.",
    icon: (
      <FeatureIcon>
        <circle cx="19.2" cy="18.2" r="3.15" {...stroke} />
        <circle cx="29.4" cy="19.4" r="2.55" {...stroke} />
        <path d="M12.6 32.4c.7-4.1 3.3-6.2 6.6-6.2s5.9 2.1 6.6 6.2" {...stroke} />
        <path d="M26.2 32.4c.45-3.1 2.2-4.7 4.5-4.7 2.5 0 4.3 1.6 4.9 4.7" {...stroke} />
      </FeatureIcon>
    ),
  },
] as const;

export function FutureSection() {
  const reduce = useReducedMotion();
  const motionProps = reduce ? {} : { variants: stagger, ...inView };
  const item = reduce ? {} : { variants: rise };

  return (
    <section className="future" aria-labelledby="futuro-titulo">
      <div className="future-bg" aria-hidden="true">
        <span className="future-bg-a" />
        <span className="future-bg-b" />
        <span className="future-bg-c" />
      </div>
      <svg className="future-divider" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#fdf9ff" d="M0 0H1440V50C1150 -48 875 110 550 88S165 3 0 41Z" />
      </svg>
      <div className="future-shell">
        <motion.div className="future-top" {...motionProps}>
          <motion.div className="future-copy" {...item}>
            <h2 id="futuro-titulo" className="future-title">
              Aprende. Practica.
              <span className="future-accent"> Impulsa tu futuro.</span>
            </h2>
            <p className="future-lead">
              Estudia idiomas con herramientas prácticas, acompañamiento de expertos y una modalidad
              flexible que se adapta a tu vida.
            </p>
            <Link href="/cursos" className="future-cta btn-soft">
              Ver cursos
              <FiArrowRight aria-hidden="true" className="hero-icon" />
            </Link>
          </motion.div>

          <motion.div className="future-visual" {...item}>
            <div className="future-blob" aria-hidden="true" />
            <svg className="future-doodle future-doodle--squiggle" viewBox="0 0 48 28" aria-hidden="true">
              <path
                d="M4 18c6-12 10 8 16-2s8 10 14-4 8 6 10 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <svg className="future-doodle future-doodle--star" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2.5 13.4 9 20 10.2 13.4 11.5 12 18l-1.4-6.5L4 10.2 10.6 9Z"
                fill="currentColor"
              />
            </svg>
            <svg className="future-doodle future-doodle--rays" viewBox="0 0 28 28" aria-hidden="true">
              <path
                d="M4 22 12 4M10 24 18 6M16 24 24 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <Image
              className="future-photo"
              src={portrait}
              alt=""
              width={839}
              height={1024}
              sizes="(min-width: 64rem) 28vw, (min-width: 48rem) 41vw, 70vw"
            />
          </motion.div>

          <motion.ul className="future-highlights" variants={stagger}>
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <motion.li key={label.join(" ")} {...item}>
                <span className="future-highlight-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="future-highlight-text">
                  <strong>{label[0]}</strong> {label[1]}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div className="future-bottom" {...motionProps}>
          <motion.h3 className="future-subtitle" {...item}>
            <span>Todo lo que necesitas para aprender y avanzar</span>
            <svg className="future-wave" viewBox="0 0 86 22" aria-hidden="true">
              <motion.path
                variants={reduce ? undefined : { hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { delay: 0.25, duration: 0.6 } } }}
                d="M2 14c8-9 14 7 22-1s12 8 20-2 14 7 22-1 12 6 18 1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </motion.h3>
          <motion.ul className="future-features" variants={stagger}>
            {FEATURES.map(({ icon, title, text }) => (
              <motion.li key={title} {...item}>
                <span className="future-feature-icon">{icon}</span>
                <h4>{title}</h4>
                <p>{text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
