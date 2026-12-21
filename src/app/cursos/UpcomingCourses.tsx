"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { PiCalendarDotsDuotone, PiClockDuotone } from "react-icons/pi";
import { LANGUAGES, LanguageFlag } from "@/components/ui/LanguageFlag";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { useCourseCarousel } from "@/components/ui/useCourseCarousel";
import type { CourseGroup } from "./upcomingCoursesData";
import styles from "./UpcomingCourses.module.css";

const date = new Intl.DateTimeFormat("es-MX", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});
const weekdays = new Intl.ListFormat("es-MX");
const week = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatDays(days: string[]) {
  const selected = new Set(days.map(day => day.trim().toLowerCase()));
  const ordered = week.filter(day => selected.has(day));
  if (ordered.length !== selected.size || ordered.length < 2) {
    return weekdays.format(Array.from(selected, capitalize));
  }

  const first = ordered[0];
  const last = ordered[ordered.length - 1];
  const consecutive = week.indexOf(last) - week.indexOf(first) + 1 === ordered.length;
  if (consecutive) return `${capitalize(first)} a ${capitalize(last)}`;
  return weekdays.format(ordered.map(day => capitalize(ordered.length > 2 ? day.slice(0, 3) : day)));
}

function formatDate(value: string) {
  return date.formatToParts(new Date(value)).map(({ type, value }) =>
    type === "month" ? capitalize(value) : value
  ).join("");
}

function CourseCard({ group }: { group: CourseGroup }) {
  const flag = LANGUAGES.find(([, language]) => language === group.language);
  return (
    <li className={styles.card}>
      <div className={styles.banner}>
        <Image src={group.banner} width={682} height={166}
          alt="" draggable={false} sizes="(min-width: 64rem) 30vw, (min-width: 44rem) 44vw, 88vw" />
      </div>
      <div className={styles.details}>
        <div className={styles.heading}>
          {flag && <span className={styles.flag}><LanguageFlag country={flag[0]} rectangular /></span>}
          <h3>{group.language}</h3>
          <span className={styles.level}>Nivel {group.level}</span>
        </div>
        <dl className={styles.dates}>
          <div>
            <dt>Inicio</dt>
            <dd><time dateTime={group.startDate}>{formatDate(group.startDate)}</time></dd>
          </div>
          <div>
            <dt>Fin</dt>
            <dd><time dateTime={group.endDate}>{formatDate(group.endDate)}</time></dd>
          </div>
        </dl>
        <dl className={styles.schedule}>
          <div>
            <dt><PiCalendarDotsDuotone aria-hidden="true" />Días de clase</dt>
            <dd>{formatDays(group.days)}</dd>
          </div>
          <div>
            <dt><PiClockDuotone aria-hidden="true" />Horario</dt>
            <dd><time>{group.startTime}</time> – <time>{group.endTime}</time></dd>
          </div>
        </dl>
      </div>
    </li>
  );
}

export function UpcomingCourses({ groups }: { groups?: CourseGroup[] | null }) {
  return groups?.length ? <GroupCarousel groups={groups} /> : null;
}

function GroupCarousel({ groups }: { groups: CourseGroup[] }) {
  const { railRef, listProps, edges, scrollByCard, scrollToCard } = useCourseCarousel();
  const visible = useInView(railRef, { once: true, amount: .12 });

  return (
    <section className={styles.section} id="proximos-cursos" aria-labelledby="upcoming-title" aria-roledescription="carrusel">
      <div className={styles.layout}>
        <header>
          <h2 id="upcoming-title">
            Próximos <span className="hero-dreams">cursos<MarkerUnderline className="hero-marker" /></span>
          </h2>
          <p>Compara los horarios y elige el grupo que mejor se adapte a tu semana.</p>
        </header>
        <div ref={railRef} className={styles.rail} data-visible={visible}>
          <ul {...listProps} id="upcoming-list" aria-label="Grupos por idioma" tabIndex={0}
            className={`course-row ${styles.list}`}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              scrollByCard(event.key === "ArrowLeft" ? -1 : 1);
            }}>
            {groups.map(group => <CourseCard key={group.id} group={group} />)}
          </ul>
        </div>
        {edges.scrollable && (
          <div className={styles.controls}>
            <button className={styles.arrow} type="button" aria-label="Ver grupo anterior" aria-controls="upcoming-list"
              disabled={!edges.left} onClick={() => scrollByCard(-1)}>
              <FiArrowLeft aria-hidden="true" />
            </button>
            <div className={styles.dots}>
              {Array.from({ length: edges.last + 1 }, (_, index) => (
                <button type="button" key={index} aria-controls="upcoming-list"
                  aria-current={edges.index === index ? "true" : undefined}
                  aria-label={`Mostrar desde el grupo ${index + 1} de ${groups.length}`}
                  onClick={() => scrollToCard(index)} />
              ))}
            </div>
            <button className={styles.arrow} type="button" aria-label="Ver grupo siguiente" aria-controls="upcoming-list"
              disabled={!edges.right} onClick={() => scrollByCard(1)}>
              <FiArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <svg className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C380 146 970 -65 1440 38V80H0Z" fill="#fdf9ff" />
      </svg>
    </section>
  );
}
