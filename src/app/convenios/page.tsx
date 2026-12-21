import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowDown, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { PiHandshakeDuotone } from "react-icons/pi";
import { contactChannels } from "@/components/layout/contactChannels";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Convenios",
  description: "Consulta los convenios de CFA MEX con el SNTSS y la Universidad Horace Mann, y conoce nuestra participación en la Expo Universidades, Preparatorias y Colegios.",
};

const partners = [
  {
    id: "sntss",
    name: "SNTSS",
    photo: "/images/sntss-asamblea.jpg",
    logo: "/images/sntss.svg",
    text: "¿Formas parte del Sindicato Nacional de Trabajadores del Seguro Social? Pregunta qué cursos de idiomas puedes tomar por convenio y cómo acreditar tu afiliación.",
    message: "Hola, me interesa el convenio con el SNTSS. ¿Está vigente? ¿Qué cursos abarca y cómo puedo acreditar mi afiliación?",
  },
  {
    id: "horace-mann",
    name: "Universidad Horace Mann",
    photo: "/images/mann-comunidad.jpg",
    logo: "/images/mann.png",
    text: "Si perteneces a la comunidad de la Universidad Horace Mann, consulta a quiénes aplica el convenio y qué necesitas para inscribirte en un curso de idiomas.",
    message: "Hola, me interesa el convenio con la Universidad Horace Mann. ¿Está vigente? ¿A quiénes aplica y cuáles son los requisitos de inscripción?",
  },
];

export default function ConveniosPage() {
  return (
    <main id="contenido" className={styles.page}>
      <section className={styles.hero} aria-labelledby="convenios-title">
        <div className={styles.frame}>
          <div className={styles.intro}>
            <h1 id="convenios-title">Nuestros <span className="hero-dreams">convenios<MarkerUnderline className="hero-marker" /></span></h1>
            <p>¿Tu escuela o sindicato tiene un convenio con CFA MEX? Encuentra tu institución y consulta cómo estudiar idiomas con nosotros.</p>
            <a className="hero-cta hero-cta-primary btn-soft" href="#instituciones">
              Ver convenios <FiArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className={styles.art} aria-hidden="true">
            <Image src="/images/convenios.webp" width={1300} height={1045} alt="" sizes="(max-width: 800px) 90vw, 48vw" loading="eager" fetchPriority="high" />
            <PiHandshakeDuotone className={styles.handshake} />
            <svg className={styles.spark} viewBox="0 0 48 48">
              <path d="M6 25h36M24 7v36M11 12l26 26M11 38l26-26" stroke="currentColor" strokeWidth="6" />
            </svg>
          </div>
        </div>
        <svg className={styles.wave} aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path fill="#fdf9ff" d="M0 36C450 161 960 -58 1440 47V90H0Z" />
        </svg>
      </section>

      <div id="instituciones" className={styles.partners}>
        {partners.map(({ id, name, photo, logo, text, message }) => (
          <section key={id} id={id} aria-labelledby={id + "-title"} className={styles.partner}>
            <div className={styles.photo}>
              <Image src={photo} alt="" fill sizes="(max-width: 800px) 88vw, 43vw" />
            </div>
            <div className={styles.logo}>
              <Image src={logo} alt="" fill unoptimized />
            </div>
            <h2 id={id + "-title"}>{name}</h2>
            <p>{text}</p>
            <a href={`${contactChannels.whatsapp.href}?text=${encodeURIComponent(message)}`}
              target="_blank" rel="noopener noreferrer" aria-label={`Consultar convenio de ${name} por WhatsApp`}>
              <FaWhatsapp aria-hidden="true" /> Consultar convenio <FiArrowUpRight aria-hidden="true" />
            </a>
          </section>
        ))}
      </div>

      <section id="expo" className={styles.expo} aria-labelledby="expo-title">
        <div>
          <HandwrittenLabel>Participamos en la</HandwrittenLabel>
          <h2 id="expo-title">Expo Universidades, Preparatorias y <span className="hero-dreams">Colegios<MarkerUnderline className="hero-marker" /></span></h2>
          <p>¿Nos conociste en la Expo? Explora los cinco idiomas que enseñamos en CFA MEX y compara las fechas y horarios de los próximos grupos.</p>
          <Link className="hero-cta hero-cta-primary btn-soft" href="/cursos#proximos-cursos">
            Ver próximos cursos <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <figure className={styles.gallery}>
          <div className={styles.collage}>
            <svg className={styles.rays} viewBox="0 0 52 50" aria-hidden="true">
              <path d="M6 37 Q16 36 24 40 M13 13 Q23 20 29 28 M38 4 L41 22" />
            </svg>
            <svg className={styles.loop} viewBox="0 0 90 116" aria-hidden="true">
              <path d="M12 5 C77 8 89 72 54 62 C22 52 72 13 81 54 Q88 86 34 105 M44 87 L32 106 L55 110" />
            </svg>
            <Image src="/images/expo-recinto.jpg" width={800} height={500}
              sizes="(max-width: 800px) 80vw, 36vw" alt="Vista general del recinto de la Expo con visitantes y módulos educativos" />
            <Image src="/images/expo-modulos.jpg" width={800} height={800}
              sizes="(max-width: 800px) 42vw, 20vw" alt="Visitantes conversan con expositores en uno de los módulos" />
            <Image src="/images/expo-mascotas.jpg" width={800} height={800}
              sizes="(max-width: 800px) 44vw, 21vw" alt="Mascotas universitarias en el escenario de la Expo" />
          </div>
        </figure>
      </section>
    </main>
  );
}
