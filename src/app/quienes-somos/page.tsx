import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiArrowDown } from "react-icons/fi";
import { LuGraduationCap, LuMessagesSquare, LuMonitorPlay, LuTrendingUp } from "react-icons/lu";
import { LuBrain, LuLightbulb, LuUsers, LuHand, LuListChecks, LuHeartHandshake, LuAward, LuMessageCircleHeart, LuHandshake, LuScale } from "react-icons/lu";
import portrait from "../../../assets-source/home/future_portrait.png";
import dashboard from "../../../assets-source/about/platform-dashboard.png";
import student from "../../../assets-source/about/student-platform.png";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: "Conoce CFA MEX. Docentes certificados, atención personalizada y tecnología para aprender idiomas y desarrollar nuevas habilidades.",
};

const pillars = [
  { icon: LuGraduationCap, title: "Docentes certificados", text: "Experiencia y preparación para una enseñanza eficaz." },
  { icon: LuMessagesSquare, title: "Atención cercana", text: "Un equipo que te brinda atención personalizada." },
  { icon: LuMonitorPlay, title: "Tecnología educativa", text: "Plataformas y herramientas digitales para aprender en línea." },
  { icon: LuTrendingUp, title: "Crecimiento personal", text: "Idiomas y nuevas habilidades para impulsar tu futuro." },
];

const values = [
  { icon: LuListChecks, title: "Responsabilidad", text: "Cumplimos los compromisos que asumimos con nuestro aprendizaje y desarrollo personal." },
  { icon: LuHeartHandshake, title: "Respeto", text: "En el aula virtual y presencial, estudiantes y docentes escuchamos sin interrumpir y expresamos nuestras diferencias sin descalificar a nadie. Así cuidamos el aprendizaje y el bienestar de todos." },
  { icon: LuAward, title: "Calidad", text: "Escuchamos las expectativas de nuestros alumnos y renovamos nuestras formas de enseñar para que cada curso responda a sus necesidades." },
  { icon: LuMessageCircleHeart, title: "Honestidad", text: "Decimos la verdad, cumplimos con nuestras obligaciones y respetamos lo que pertenece a los demás. Reconocemos el trabajo ajeno y actuamos con sinceridad sin esperar nada a cambio." },
  { icon: LuHandshake, title: "Compromiso", text: "Cada integrante de CFA asume la responsabilidad ética de respetar las políticas de la institución y trabajar por su misión, su visión y sus objetivos." },
  { icon: LuScale, title: "Igualdad", text: "Adaptamos la enseñanza a las necesidades de cada grupo para que todas las personas tengan oportunidades de desarrollarse plenamente y mejorar su calidad de vida." },
];

export default function QuienesSomosPage() {
  return (
    <main id="contenido" className={styles.page}>
      <section className={styles.hero} aria-labelledby="nosotros-titulo">
        <div className={styles.heroGrid}>
          <div className={styles.intro}>
            <h1 id="nosotros-titulo">¿Quiénes somos?</h1>
            <p className={styles.statement}>Aprende idiomas.<br /><span>Impulsa tu futuro.<MarkerUnderline className={styles.statementMarker} /></span></p>
            <p className={styles.description}>
              En el Centro de Formación Académica (CFA MEX) somos una institución comprometida con la calidad educativa y el crecimiento personal y profesional de nuestros estudiantes. Contamos con docentes certificados, capacitados para brindar una enseñanza eficaz, y un equipo administrativo dedicado a ofrecer una atención cercana y personalizada.
            </p>
            <div className={styles.actions}>
              <a className={styles.secondary} href="#plataforma">Conoce la plataforma <FiArrowDown aria-hidden="true" /></a>
            </div>
          </div>
          <div className={styles.platformPreview}>
            <div className={styles.orbit} aria-hidden="true" />
            <Image src={dashboard} alt="Vista de la plataforma CFA MEX con calendario de cursos, tareas y seguimiento del progreso." sizes="(min-width: 1024px) 59vw, 95vw" loading="eager" fetchPriority="high" />
            <span className={styles.previewLabel}><span aria-hidden="true" />Tu aprendizaje, conectado.</span>
          </div>
        </div>
      </section>

      <section className={styles.pillars} aria-labelledby="pilares-titulo">
        <div className={styles.pillarHeading}>
          <h2 id="pilares-titulo">Tu aprendizaje, en buenas manos.</h2>
          <svg className={styles.pillarWave} viewBox="0 0 180 24" aria-hidden="true">
            <path d="M3 15Q15 2 29 13T55 12 82 13 109 10 137 12 177 10" />
          </svg>
        </div>
        <div className={styles.cards}>
          {pillars.map(({ icon: Icon, title, text }) => (
            <article className={styles.card} key={title}>
              <span className={styles.icon}><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.platform} id="plataforma" aria-labelledby="plataforma-titulo">
        <div className={styles.studentScene}>
          <div className={styles.studentBackdrop} aria-hidden="true" />
          <Image src={student} alt="Estudiante con audífonos utiliza la plataforma CFA MEX desde su computadora." sizes="(min-width: 1024px) 46vw, 90vw" />
          <span className={styles.studentNote}><FiCheck aria-hidden="true" /><span>Conectamos contigo.<small>Aprende desde donde estés.</small></span></span>
        </div>
        <div className={styles.platformText}>
          <HandwrittenLabel>Cerca de ti, en línea</HandwrittenLabel>
          <h2 id="plataforma-titulo">Experiencia que enseña.<br /><span className={styles.accent}>Tecnología que conecta.<MarkerUnderline className={styles.marker} /></span></h2>
          <p>Evolucionamos nuestros métodos de enseñanza mediante la integración de plataformas tecnológicas y herramientas digitales, ofreciendo una experiencia de aprendizaje en línea más dinámica, flexible e interactiva.</p>
          <p>Combinamos la experiencia de nuestros docentes con la innovación tecnológica para facilitar el aprendizaje de idiomas, desarrollar nuevas habilidades y abrir oportunidades que impulsen el futuro de nuestros estudiantes.</p>
          <Link href="/cursos" className={styles.textLink}>Encuentra tu próximo curso <FiArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
      <div className={styles.purpose}>
        <section className={styles.mission} aria-labelledby="mision">
          <div className={styles.missionBody}>
            <h2 id="mision">Nuestra <span>misión<MarkerUnderline className={styles.titleStroke} /></span></h2>
            <p>
              En CFA creamos herramientas para impulsar tu desarrollo personal y laboral. Ofrecemos cursos de formación profesional para el empleo, capacitación interna para empresas y clases para particulares.
            </p>
            <p>
              Nuestro equipo de profesionales combina su experiencia con el apoyo de la tecnología para adaptar la enseñanza a tus necesidades y brindarte un servicio de calidad en todo momento.
            </p>
          </div>
          <div className={styles.promise}>
            <Image src="/images/testimonials/estudiante-laptop.webp" alt="" width={160} height={160} />
            <p>
              No importa de qué país, estado o ciudad seas. Si tienes ganas de superarte, <strong>te ayudamos a cumplir tu sueño.</strong>
            </p>
          </div>
        </section>

        <section className={styles.vision} aria-labelledby="vision">
          <h2 id="vision">Nuestra <span>visión<MarkerUnderline className={styles.titleStroke} /></span></h2>
          <svg className={styles.world} viewBox="0 0 500 200" aria-hidden="true">
            <g transform="translate(340 172) rotate(24)" fill="none" stroke="currentColor" strokeWidth="3">
              <circle r="158" fill="currentColor" fillOpacity=".35" />
              <ellipse rx="93" ry="158" />
              <path d="M0-158V158M-158 0H158M-136-80Q0-28 136-80M-136 80Q0 28 136 80M-91-129Q0-98 91-129" />
            </g>
            <path d="M-8 163C142 184 193 17 117 59S160 215 350 65" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 10" />
            <path d="M335 47 423 17 378 99 369 62Z" fill="#fff" />
            <path d="M369 62 423 17 359 57 354 81Z" fill="#bbcbff" />
          </svg>
          <p>
            Aspiramos a ser un centro educativo <strong>sin fronteras</strong>, inclusivo y competitivo, reconocido por la calidad de su enseñanza y su compromiso social.
          </p>
          <p>
            Nuestros principios y valores nos guían para contribuir al desarrollo de cada estudiante. Trabajamos día a día para adaptarnos a las necesidades de nuestro entorno y ofrecer un mejor servicio a nuestros alumnos.
          </p>
        </section>
      </div>

      <section className={styles.aim} aria-labelledby="proposito">
        <div className={styles.portrait} aria-hidden="true">
          <Image src={portrait} alt="" sizes="(min-width: 900px) 28vw, 58vw" />
          <span><LuBrain />Pensamiento crítico</span>
          <span><LuLightbulb />Creatividad</span>
          <span><LuUsers />Cooperación</span>
          <span><LuHand />Participación</span>
        </div>
        <div>
          <h2 id="proposito">Nuestro <span>propósito<MarkerUnderline className={styles.titleStroke} /></span></h2>
          <p>Queremos que aprendas a cuestionar lo que lees, proponer ideas propias, colaborar con los demás y participar activamente en clase. Así, cada curso contribuye a tu crecimiento personal, moral e intelectual.</p>
          <p>Nuestro propósito es que, al terminar tu formación en CFA, puedas aplicar lo aprendido en el campo que te interesa y tengas las herramientas para alcanzar tus metas personales y laborales.</p>
        </div>
      </section>

      <section className={styles.values} aria-labelledby="valores">
        <h2 id="valores">Nuestros <span>valores<MarkerUnderline className={styles.titleStroke} /></span></h2>
        <div className={styles.valueGrid}>
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <h3><Icon aria-hidden="true" />{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
