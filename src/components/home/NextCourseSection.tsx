"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LuAward, LuGraduationCap, LuLaptop } from "react-icons/lu";
import desk from "../../../assets-source/home/course-desk.png";
import { inView, rise, stagger } from "./reveal";

const POINTS = [
  { icon: LuGraduationCap, label: "Cursos especializados", lines: ["Cursos", "especializados"] },
  { icon: LuLaptop, label: "Modalidad en línea", lines: ["Modalidad", "en línea"] },
  { icon: LuAward, label: "Certificación oficial", lines: ["Certificación", "oficial"] },
] as const;

export function NextCourseSection() {
  const reduce = useReducedMotion();
  const motionProps = reduce ? {} : { variants: stagger, ...inView };
  const item = reduce ? {} : { variants: rise };

  return (
    <section className="invite" aria-labelledby="invierte-titulo">
      <div className="invite-frame">
        <p className="invite-message">
          <span className="invite-rays" aria-hidden="true" />
          Tu próximo<br />curso empieza<br />
          <strong>aquí</strong>
          <span className="invite-heart" aria-hidden="true">♡</span>
        </p>
        <motion.div className="invite-copy" {...motionProps}>
          <motion.h2 id="invierte-titulo" className="invite-title" {...item}>
            Invierte en <span className="invite-mark">ti<span className="invite-rays" aria-hidden="true" /></span>
          </motion.h2>
          <motion.p className="invite-lead" {...item}>
            Estudia un nuevo idioma, desarrolla tus habilidades y abre más oportunidades{" "}
            <span className="whitespace-nowrap">para tu futuro.</span>
          </motion.p>
          <motion.div {...item}>
            <Link href="/cursos" className="hero-cta btn-soft">
              Ver todos los cursos
              <FiArrowRight aria-hidden="true" className="hero-icon" />
            </Link>
          </motion.div>
          <motion.ul className="invite-points" {...item}>
            {POINTS.map(({ icon: Icon, label, lines }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                <span>
                  {lines[0]}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
        <div className="invite-desk">
          <span className="invite-rays" aria-hidden="true" />
          <Image src={desk} alt="" sizes="(min-width: 60rem) 30vw, (min-width: 40rem) 30rem, 88vw" />
          <ul className="invite-note">
            {["Estudia", "Practica", "Avanza"].map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="invite-wave" aria-hidden="true" />
    </section>
  );
}
