"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight, FiBookOpen, FiCalendar, FiCheck, FiClock, FiCreditCard, FiFileText, FiPlay, FiUser, FiVideo } from "react-icons/fi";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { inView, rise, stagger } from "@/components/home/reveal";
import styles from "./PlatformSection.module.css";

const features = [
  { id: "calendar", icon: FiCalendar, title: "Calendario de clases", description: "Consulta tus horarios, próximas sesiones y fechas de entrega." },
  { id: "classes", icon: FiVideo, title: "Clases en línea", description: "Accede a tus sesiones en vivo y repasa las grabaciones." },
  { id: "tasks", icon: FiBookOpen, title: "Tareas y materiales", description: "Encuentra tus actividades y recursos de estudio en un mismo lugar." },
  { id: "profile", icon: FiUser, title: "Tu perfil y pagos", description: "Consulta tu información académica y el estado de tu suscripción." },
] as const;

type Feature = (typeof features)[number]["id"];

function CalendarPreview() {
  const days = [["LUN", 14], ["MAR", 15], ["MIÉ", 16], ["JUE", 17], ["VIE", 18]] as const;
  return (
    <>
      <h3>Calendario de cursos</h3>
      <p className={styles.screenSubtitle}>Clases y entregas de la semana</p>
      <div className={styles.summary}>
        <div><FiVideo /> Clases programadas<strong>3</strong></div>
        <div><FiFileText /> Tareas por entregar<strong>1</strong></div>
      </div>
      <div className={styles.calendar}>
        <div className={styles.calendarHeading}><strong>Diciembre 14 – 18</strong><span>Semana</span></div>
        <div className={styles.week}>
          <div />
          {days.map(([day, date]) => <div key={day}>{day}<strong data-today={date === 15}>{date}</strong></div>)}
        </div>
        <div className={styles.schedule}>
          {["09:00", "10:00", "11:00", "12:00", "13:00"].map((hour) => <span key={hour}>{hour}</span>)}
          <div className={styles.events}>
            <div className={styles.event} data-course="english"><small>NIVEL 1</small><strong>Inglés</strong><span>Clase en vivo</span></div>
            <div className={styles.event} data-course="french"><small>NIVEL 1</small><strong>Francés</strong><span>Clase en vivo</span></div>
            <div className={styles.event} data-course="italian"><small>NIVEL 2</small><strong>Italiano</strong><span>Clase en vivo</span></div>
            <div className={styles.event} data-course="task"><FiFileText /> Entrega</div>
          </div>
        </div>
      </div>
    </>
  );
}

function ClassesPreview() {
  return (
    <>
      <h3>Mis clases</h3>
      <p className={styles.screenSubtitle}>Inglés · Nivel 1</p>
      <div className={styles.liveCard}>
        <span className={styles.liveBadge}><i /> Próxima clase</span>
        <FiVideo className={styles.liveIcon} />
        <strong>Conversaciones cotidianas</strong>
        <span><FiClock /> Martes · 10:00</span>
      </div>
      <h4 className={styles.screenHeading}>Clases grabadas</h4>
      {["Presentaciones y saludos", "Expresiones de uso diario", "Preguntas y respuestas"].map((title, i) => (
        <div className={styles.screenRow} key={title}>
          <span className={styles.smallIcon}><FiPlay /></span><div><strong>{title}</strong><small>Clase {i + 1} · Grabación</small></div><FiPlay />
        </div>
      ))}
    </>
  );
}

function TasksPreview() {
  return (
    <>
      <h3>Tareas y recursos</h3>
      <p className={styles.screenSubtitle}>Inglés · Nivel 1</p>
      <div className={styles.summary}>
        <div><FiClock /> Pendientes<strong>1</strong></div>
        <div><FiCheck /> Entregadas<strong>2</strong></div>
      </div>
      <h4 className={styles.screenHeading}>Actividades del curso</h4>
      {["Mi rutina diaria", "Presentación personal", "Práctica de vocabulario"].map((title, i) => (
        <div className={styles.screenRow} key={title}>
          <span className={styles.smallIcon}><FiFileText /></span><div><strong>{title}</strong><small>{i === 0 ? "Próxima entrega · viernes" : "Actividad entregada"}</small></div>
          <span className={styles.status} data-pending={i === 0}>{i === 0 ? "Pendiente" : "Entregada"}</span>
        </div>
      ))}
      <h4 className={styles.screenHeading}>Material de estudio</h4>
      <div className={styles.screenRow}><span className={styles.smallIcon}><FiBookOpen /></span><div><strong>Guía de vocabulario</strong><small>Documento del curso</small></div></div>
    </>
  );
}

function ProfilePreview() {
  return (
    <>
      <div className={styles.profileHeader}><span className={styles.avatar}>E</span><div><strong>Mi perfil</strong><small>Estudiante · Demo</small></div><span className={styles.activeBadge}>Activo</span></div>
      <div className={styles.profileTabs}><span>Datos</span><span>Pagos</span><span>Cursos</span><span>Actividades</span></div>
      <div className={styles.profileCard}><h4><FiUser /> Información académica</h4><div><span>Curso<strong>Inglés</strong></span><span>Nivel<strong>1</strong></span><span>Estado<strong>En curso</strong></span></div></div>
      <div className={styles.profileCard}><h4><FiCreditCard /> Suscripción</h4><div><span>Estado<strong>Vigente</strong></span><span>Último pago<strong>Registrado</strong></span></div></div>
      <div className={styles.profileCard}><h4><FiClock /> Actividad reciente</h4><p><FiCheck /> Inscripción registrada</p><p><FiCheck /> Pago validado</p></div>
    </>
  );
}

const previews = { calendar: CalendarPreview, classes: ClassesPreview, tasks: TasksPreview, profile: ProfilePreview };

export function PlatformSection() {
  const [selected, setSelected] = useState<Feature>("calendar");
  const reduce = useReducedMotion();
  const reveal = reduce ? { initial: false as const } : inView;
  const Preview = previews[selected];

  return (
    <section className={styles.section} id="plataforma-cursos" aria-labelledby="platform-title">
      <svg className={styles.topWave} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V46C1190 8 1010 95 755 66C500 37 270 5 0 62Z" fill="#fdf9ff" />
      </svg>
      <motion.header className={styles.header} {...reveal} variants={stagger}>
        <motion.div variants={rise}><HandwrittenLabel>Nuestra plataforma en línea</HandwrittenLabel></motion.div>
        <motion.h2 id="platform-title" variants={rise}>Todo lo que necesitas para <span className="hero-dreams">aprender<MarkerUnderline className="hero-marker" /></span></motion.h2>
        <motion.p variants={rise}>Organiza tus clases, practica y consulta tu información académica desde un mismo lugar.</motion.p>
      </motion.header>
      <motion.div className={styles.layout} {...reveal} variants={stagger}>
        <motion.div className={styles.features} role="group" aria-label="Funciones de la plataforma" variants={stagger}>
          {features.map(({ id, icon: Icon, title, description }) => (
            <motion.button key={id} type="button" variants={rise} className={styles.feature} aria-pressed={selected === id} aria-controls="platform-preview" onClick={() => setSelected(id)}>
              <span className={styles.icon}><Icon aria-hidden="true" /></span>
              <span className={styles.featureCopy}><strong>{title}</strong><span>{description}</span></span>
              <span className={styles.arrow}><FiArrowRight aria-hidden="true" /></span>
            </motion.button>
          ))}
        </motion.div>
        <motion.figure className={styles.scene} variants={rise}>
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.device}>
            <div className={styles.camera} aria-hidden="true" />
            <div className={styles.screen} id="platform-preview" aria-live="polite">
              <div className={styles.screenNav}>
                <Image src="/brand/logo-cfa.png" alt="CFA" width={72} height={27} />
                <div className={styles.screenLinks}>{features.map(({ id, icon: Icon, title }) => <span key={id} data-active={selected === id}><Icon /> <span>{title.split(" ")[0]}</span></span>)}</div>
                <span className={styles.userAvatar}>E</span>
              </div>
              <motion.div key={selected} className={styles.screenContent} initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
                <Preview />
              </motion.div>
            </div>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
}
