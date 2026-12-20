"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { FiChevronDown, FiSend } from "react-icons/fi";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Consulta desde el sitio web: ${topic}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\nAsunto: ${topic}\n\nMensaje:\n${message}`);
    window.location.href = `mailto:controlescolar@cfamex.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="formulario-contacto" className={styles.section} aria-labelledby="form-title">
      <svg className={styles.waves} viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#e0efff" d="M0 90C390 300 950 -100 1440 110V700H0Z" />
        <path fill="#b6daff" d="M0 265C410 50 840 590 1440 200V700H0Z" />
        <path fill="#78b7ff" d="M0 380C500 660 960 120 1440 410V700H0Z" />
        <path fill="#2876ed" d="M0 570C520 300 1000 770 1440 475V700H0Z" />
      </svg>
      <div className={styles.layout}>
        <div className={styles.art} aria-hidden="true">
          <Image src="/images/contact/advisor-form.webp" width={850} height={1294} sizes="(max-width: 800px) 220px, 40vw" alt="" />
          <span>✳</span>
        </div>
        <form className={styles.form} onSubmit={handleSubmit} aria-labelledby="form-title">
          <h2 id="form-title">Envíanos un <span className="hero-dreams">mensaje<MarkerUnderline className="hero-marker" /></span></h2>
          <div className={styles.row}>
            <div className={styles.field}><label htmlFor="contact-name">Tu nombre</label><input id="contact-name" name="name" type="text" autoComplete="name" placeholder="¿Cómo te llamas?" required maxLength={100} /></div>
            <div className={styles.field}><label htmlFor="contact-email">Correo electrónico</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="nombre@correo.com" required maxLength={254} /></div>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-topic">¿Sobre qué nos escribes?</label>
            <div className={styles.topic}>
              <select id="contact-topic" name="topic" required defaultValue="">
                <option value="" disabled hidden>Selecciona un tema</option>
                <option>Cursos e inscripciones</option>
                <option>Pagos</option>
                <option>Plataforma y clases</option>
                <option>Certificaciones</option>
                <option>Otro tema</option>
              </select>
              <FiChevronDown aria-hidden="true" />
            </div>
          </div>
          <div className={styles.field}><label htmlFor="contact-message">Tu mensaje</label><textarea id="contact-message" name="message" rows={5} placeholder="Cuéntanos un poco más para poder ayudarte..." required maxLength={3000} /></div>
          <p className={styles.note}>Podrás revisar el mensaje en tu aplicación de correo antes de enviarlo.</p>
          <button type="submit" className={`${styles.submit} btn-soft`}>Preparar correo <FiSend aria-hidden="true" /></button>
        </form>
      </div>
      <svg className={styles.edge} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#fdf9ff" d="M0 44Q300 118 680 56T1440 55V100H0Z" />
      </svg>
    </section>
  );
}
