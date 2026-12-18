"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight, FiMail, FiLock } from "react-icons/fi";
import { LuGraduationCap, LuLaptop, LuClock } from "react-icons/lu";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { inView, rise, stagger } from "@/components/home/reveal";
import styles from "./CourseEnrollmentBanner.module.css";

const enrollmentUrl = "https://cfamex-plataforma.com/pre-registro";

function LoginPreview() {
  return (
    <div className={styles.loginForm}>
      <Image src="/brand/logo-cfa.png" width={200} height={75} alt="" />
      <strong>¡Bienvenido de nuevo!</strong>
      <small>Inicia sesión para continuar</small>
      <div className={styles.fields}>
        <span>Correo electrónico</span>
        <span className={styles.field}><FiMail /> Correo electrónico</span>
        <span>Contraseña</span>
        <span className={styles.field}><FiLock /> Contraseña</span>
        <span className={styles.signIn}>Iniciar sesión</span>
        <span className={styles.register}>Crear una cuenta</span>
      </div>
    </div>
  );
}

export function CourseEnrollmentBanner() {
  const reduce = useReducedMotion();
  const reveal = reduce ? { initial: false as const } : inView;
  return (
    <section id="inscripciones" className={`invite ${styles.banner}`} aria-labelledby="enrollment-title">
      <svg className={styles.topWave} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V48C1190 108 1010 22 755 44C500 66 270 112 0 42Z" fill="#f2edff" />
      </svg>
      <div className={styles.frame}>
        <motion.div className={styles.copy} {...reveal} variants={stagger}>
          <motion.div className={styles.eyebrow} variants={rise}><HandwrittenLabel>Próximo inicio de clases</HandwrittenLabel></motion.div>
          <motion.h2 id="enrollment-title" variants={rise}>
            Empieza el <time dateTime="2027-01-07" className={styles.date}>7 de enero<MarkerUnderline className="hero-marker" /></time>
          </motion.h2>
          <motion.p className={styles.lead} variants={rise}>Comienza 2027 aprendiendo un nuevo idioma. Crea tu cuenta y da el primer paso hacia tus metas.</motion.p>
          <motion.div variants={rise}>
            <a className={`hero-cta btn-soft ${styles.button}`} href={enrollmentUrl}>
              Suscríbete ahora <FiArrowRight className="hero-icon" aria-hidden="true" />
            </a>
          </motion.div>
          <motion.ul className={styles.benefits} variants={rise}>
            <li><LuGraduationCap aria-hidden="true" /> Cursos de idiomas</li>
            <li><LuLaptop aria-hidden="true" /> Modalidad en línea</li>
            <li><LuClock aria-hidden="true" /> Horarios flexibles</li>
          </motion.ul>
        </motion.div>
        <motion.div className={styles.art} {...reveal} variants={rise} aria-hidden="true">
          <div className={styles.glow} />
          <div className={styles.laptop}>
            <Image src="/images/platform/login-laptop.webp" alt="" width={1440} height={908} sizes="(min-width: 960px) 46vw, 80vw" />
          </div>
          <div className={styles.phone}>
            <div className={styles.phoneScreen}><LoginPreview /></div>
          </div>
          <span className={styles.artNote}>¡Tu futuro empieza aquí!</span>
          <span className={styles.spark}>✳</span>
        </motion.div>
      </div>
      <div className="invite-wave" aria-hidden="true" />
    </section>
  );
}
