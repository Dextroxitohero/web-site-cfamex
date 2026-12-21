"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { inView, rise, stagger } from "@/components/home/reveal";
import styles from "./TeachersSection.module.css";

const teaching = [
  {
    title: "Aprende a expresarte con confianza",
    description: "Practica conversaciones, aclara tus dudas y encuentra las palabras que necesitas para comunicar tus ideas en otro idioma.",
    image: "conversation",
    label: "Comunicación",
    accent: "lavender",
  },
  {
    title: "Comprende el idioma paso a paso",
    description: "Descubre cómo funciona cada idioma con explicaciones claras, ejemplos cotidianos y ejercicios que te ayudan a reforzar lo aprendido.",
    image: "learning",
    label: "Comprensión",
    accent: "blue",
  },
  {
    title: "Conecta con nuevas culturas",
    description: "Explora los contextos, las expresiones y las costumbres que dan sentido a un idioma. Lleva lo que aprendes en clase a situaciones reales.",
    image: "culture",
    label: "Cultura",
    accent: "pink",
  },
] as const;

export function TeachersSection() {
  const reduce = useReducedMotion();
  const reveal = reduce ? { initial: false as const } : inView;

  return (
    <section id="profesores" className={styles.section} aria-labelledby="teachers-title">
      <motion.header className={styles.header} {...reveal} variants={stagger}>
        <motion.div variants={rise}>
          <HandwrittenLabel>Nuestro equipo docente</HandwrittenLabel>
        </motion.div>
        <motion.h2 id="teachers-title" variants={rise}>
          Aprende de quienes aman{" "}
          <span className="hero-dreams">
            enseñar<MarkerUnderline className="hero-marker" />
          </span>
        </motion.h2>
        <motion.p variants={rise}>Un idioma se aprende mejor cuando tienes a alguien que te acompaña en el camino.</motion.p>
      </motion.header>
      <div className={styles.rows}>
        {teaching.map((item) => (
          <motion.article key={item.image} className={styles.row} data-accent={item.accent} {...reveal} variants={stagger}>
            <motion.div className={styles.copy} variants={stagger}>
              <motion.span className={styles.label} variants={rise}>{item.label}</motion.span>
              <motion.h3 variants={rise}>{item.title}</motion.h3>
              <motion.p variants={rise}>{item.description}</motion.p>
            </motion.div>
            <motion.figure className={styles.portrait} variants={rise}>
              <div className={styles.shape}>
                <Image src={`/images/teachers/portrait-${item.image}.webp`} alt="" fill sizes="(max-width: 640px) 85vw, 42vw" />
              </div>
              <span className={styles.orbit} aria-hidden="true" />
              <svg className={styles.spark} viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 2v28M2 16h28M6 6l20 20M6 26 26 6" stroke="currentColor" strokeWidth="4" />
              </svg>
              <span className={styles.dot} aria-hidden="true" />
            </motion.figure>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
