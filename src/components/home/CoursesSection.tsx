"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useCourseCarousel } from "@/components/ui/useCourseCarousel";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { inView, rise, stagger } from "./reveal";

const COURSES = [
  {
    name: "Inglés",
    native: "English",
    image: "ingles",
    tone: "bg-[#d7c6fb]",
    text: "Conecta con el mundo y abre nuevas oportunidades profesionales.",
  },
  {
    name: "Alemán",
    native: "Deutsch",
    image: "aleman",
    tone: "bg-[#f7b7d4]",
    text: "Impulsa tu futuro académico, científico y profesional.",
  },
  {
    name: "Francés",
    native: "Français",
    image: "frances",
    tone: "bg-[#f6d56b]",
    text: "Descubre un idioma que conecta la cultura, el arte y los negocios.",
  },
  {
    name: "Italiano",
    native: "Italiano",
    image: "italiano",
    tone: "bg-[#9ed6f8]",
    text: "Explora la historia, el arte y la creatividad de Italia.",
  },
  {
    name: "Chino mandarín",
    native: "中文",
    image: "chino-mandarin",
    tone: "bg-[#e4d7fb]",
    text: "Conecta con una cultura milenaria y nuevas oportunidades globales.",
  },
] as const;

export function CoursesSection() {
  const { railRef, listProps, edges, scrollByCard } = useCourseCarousel();

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="grid gap-10 bg-[#fdf9ff] px-[6%] py-16 lg:grid-cols-[minmax(min-content,22%)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-24"
        aria-labelledby="cursos-titulo"
      >
        <div>
          <HandwrittenLabel>Nuestros cursos</HandwrittenLabel>
          <h2
            id="cursos-titulo"
            className="mt-5 text-balance text-[#1b1633]"
          >
            Empieza con el idioma que te inspira
          </h2>
          <p className="mt-5 max-w-[34ch] type-lead text-[#514b63]">
            Elige entre cinco idiomas y encuentra el curso que va con tus metas.
          </p>
          <div className="mt-7 flex w-max max-w-full items-center gap-4">
            <Link
              href="/cursos"
              className="btn-soft inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border-2 border-[#5428d6] px-5 whitespace-nowrap text-[#5428d6] focus-visible:text-white hover:text-white"
              style={{ "--hover-tint": "#5428d6" } as CSSProperties}
            >
              Ver todos los cursos
              <FiArrowRight aria-hidden="true" size={18} />
            </Link>
            <svg
              className="hidden w-12 text-[#8d67f3] lg:block"
              viewBox="0 0 48 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 5c3 15 20 23 40 14M34 11l9 8-10 6" />
            </svg>
          </div>
        </div>

        <div ref={railRef} className="course-rail">
          {edges.scrollable ? (
            <button
              type="button"
              className="course-scroll"
              aria-label="Ver cursos anteriores"
              aria-hidden={edges.left ? undefined : true}
              tabIndex={edges.left ? undefined : -1}
              data-hidden={edges.left ? undefined : true}
              onClick={() => scrollByCard(-1)}
            >
              <FiArrowLeft aria-hidden="true" />
            </button>
          ) : null}
          <motion.ul
            {...listProps}
            className={`course-row -my-10 flex min-w-0 flex-1 snap-x gap-5 overflow-x-auto py-10 ${edges.scrollable ? "cursor-grab active:cursor-grabbing" : ""}`}
            variants={stagger}
            {...inView}
          >
          {COURSES.map((course) => (
            <motion.li key={course.name} className="w-64 shrink-0 snap-start lg:w-auto lg:min-w-60 lg:flex-1" variants={rise}>
              <Link
                href="/cursos"
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgb(65_30_110/0.1)]"
              >
                <div className="course-image relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`/images/courses/${course.image}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 18vw, 16rem"
                    className="object-cover"
                  />
                </div>
                <span
                  className={`relative -mt-3.5 ml-4 w-fit rounded-lg px-3 py-1 type-label text-[#2a2144] ${course.tone}`}
                  lang={course.native === "中文" ? "zh" : undefined}
                >
                  {course.native}
                </span>
                <h3 className="mt-3 px-4 type-card-title text-[#1b1633]">{course.name}</h3>
                <p className="mt-1.5 px-4 pb-5 type-card text-[#514b63]">{course.text}</p>
              </Link>
            </motion.li>
          ))}
          </motion.ul>
          {edges.scrollable ? (
            <button
              type="button"
              className="course-scroll"
              aria-label="Ver cursos siguientes"
              aria-hidden={edges.right ? undefined : true}
              tabIndex={edges.right ? undefined : -1}
              data-hidden={edges.right ? undefined : true}
              onClick={() => scrollByCard(1)}
            >
              <FiArrowRight aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </section>
    </MotionConfig>
  );
}
