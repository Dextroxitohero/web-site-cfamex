import Image from "next/image";
import { FiCheck, FiVideo } from "react-icons/fi";
import dashboard from "../../../assets-source/about/platform-dashboard.png";
import student from "../../../assets-source/home/hero-student.png";
import announcement from "../../../assets-source/home/hero-announcement.png";
import { LANGUAGES, LanguageFlag } from "@/components/ui/LanguageFlag";

export function PlatformArtwork() {
  return (
    <div className="hero-dashboard" aria-hidden="true">
      <Image src={dashboard} alt="" draggable={false} sizes="(max-width: 40rem) 94vw, (orientation: portrait) 76vw, 54vw" />
      <span className="hero-notice hero-live"><FiVideo />Clase en vivo</span>
      <span className="hero-notice hero-done"><FiCheck />Tarea entregada</span>
      <svg className="hero-rays" viewBox="0 0 64 62" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        <path d="M7 41l22 9M22 13l18 22M55 5l-1 19" />
      </svg>
    </div>
  );
}

export function StudentArtwork() {
  return (
    <div className="hero-student">
      <Image src={student} alt="Estudiante con audífonos sostiene una tableta frente a su escritorio."
        sizes="(max-width: 639px) 210vw, (orientation: portrait) 163vw, 94vw"
        loading="eager" fetchPriority="high" />
    </div>
  );
}

export function AnnouncementArtwork() {
  return (
    <>
      <div className="hero-announcement">
        <div className="hero-speaker">
          <svg className="hero-halo" viewBox="0 0 400 380" aria-hidden="true">
            <defs>
              <linearGradient id="hero-halo-fill" x2="1" y2="1">
                <stop stopColor="#95daff" />
                <stop offset="1" stopColor="#e8c5ff" />
              </linearGradient>
            </defs>
            <path fill="url(#hero-halo-fill)" d="M74 107C59 17 159 -13 217 43S325 50 373 132 341 239 315 292 203 391 142 345 54 337 34 253 -2 156 49 137Q78 128 74 107Z" />
            <g className="hero-sparks" fill="none" stroke="#b832fb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M42 89l-5 -13m16 8 9 -20m3 29 12 -7M79 115l-9 14h18Z" />
              <circle cx="95" cy="310" r="7" fill="#168cff" stroke="white" strokeWidth="1" />
            </g>
          </svg>
          <Image src={announcement} alt="Megáfono y calendario del 11 de enero de 2027"
            sizes="(max-width: 639px) 66vw, (orientation: portrait) 61vw, 41vw"
            loading="eager" fetchPriority="low" />
        </div>
      </div>
      <ul className="hero-languages" aria-label="Idiomas disponibles">
        {LANGUAGES.map(([country, name]) => (
          <li key={country}>
            <span className="hero-flag">
              <LanguageFlag country={country} />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
