"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./ContactHero.module.css";

const channels = [
  { id: "facebook", name: "Facebook", text: "Síguenos", icon: FaFacebookF, href: "https://www.facebook.com/centrodeformacionacademica" },
  { id: "instagram", name: "Instagram", text: "Síguenos", icon: FaInstagram, href: "https://www.instagram.com/centroformacionacademica/" },
  { id: "whatsapp", name: "WhatsApp", text: "Envíanos un mensaje", icon: FaWhatsapp, href: "https://wa.me/524441939206" },
  { id: "email", name: "Correo electrónico", text: "Control escolar", icon: FiMail, href: "mailto:controlescolar@cfamex.com" },
] as const;

export function ContactHero() {
  const reduce = useReducedMotion();
  const appear = (delay: number) => reduce ? {} : {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .55, delay, ease: [.23, 1, .32, 1] as const },
  };

  return (
    <section className={styles.hero} aria-labelledby="contact-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <motion.div {...appear(0)}><HandwrittenLabel>Contáctanos</HandwrittenLabel></motion.div>
          <motion.h1 id="contact-title" {...appear(.1)}>
            Estamos aquí <br />
            <span className={styles.titleLine}>para{" "}<span className="hero-dreams">ayudarte<MarkerUnderline className="hero-marker" /></span></span>
          </motion.h1>
          <motion.p className={styles.lead} {...appear(.2)}>
            ¿Tienes dudas sobre nuestros cursos, inscripciones o la plataforma? Ponte en contacto con nuestro equipo y elige el canal que más te convenga.
          </motion.p>
          <motion.div className={styles.contact} {...appear(.3)}>
            <a className="hero-cta hero-cta-primary btn-soft" href="https://wa.me/524441939206" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" className={styles.ctaIcon} /> Escríbenos <FiArrowUpRight aria-hidden="true" className="hero-icon" />
            </a>
          </motion.div>
        </div>
        <div className={styles.visual}>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.circle} />
            <div className={styles.orbit} />
            <div className={styles.orbitInner} />
            <span className={styles.spark}>✳</span>
            <span className={styles.dot} />
            <motion.div className={styles.portrait} {...appear(.15)}>
              <Image src="/images/contact/contact-advisor.webp" alt="" fill sizes="(max-width: 896px) 72vw, 38vw" loading="eager" fetchPriority="high" />
            </motion.div>
          </div>
          <ul className={styles.channels} aria-label="Redes y canales de contacto">
            {channels.map(({id, name, text, icon: Icon, href}, index) => (
              <motion.li key={id} data-channel={id} {...appear(.28 + index * .09)}>
                <a href={href} target={id === "email" ? undefined : "_blank"} rel={id === "email" ? undefined : "noopener noreferrer"} className={styles.channel}>
                  <span className={styles.channelIcon}><Icon aria-hidden="true" /></span>
                  <span className={styles.channelText}><strong>{name}</strong><small>{text}</small></span>
                  <FiArrowUpRight className={styles.channelArrow} aria-hidden="true" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <svg className={styles.wave} viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 24C220 110 440 96 727 62S1200 10 1440 70V110H0Z" fill="#fdf9ff" />
      </svg>
    </section>
  );
}
