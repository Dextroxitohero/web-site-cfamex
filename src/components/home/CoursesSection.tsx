"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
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
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="grid gap-10 bg-[#fdf9ff] px-[6%] py-16 lg:grid-cols-[minmax(16rem,22%)_1fr] lg:items-center lg:gap-12 lg:py-24"
        aria-labelledby="cursos-titulo"
      >
        <div>
          <HandwrittenLabel>Nuestros cursos</HandwrittenLabel>
          <h2
            id="cursos-titulo"
            className="mt-5 text-[clamp(1.75rem,7vw,2.5rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance text-[#1b1633] lg:text-[clamp(1.9rem,2.4vw,2.5rem)]"
          >
            Empieza con el idioma que te inspira
          </h2>
          <p className="mt-5 max-w-[34ch] leading-relaxed text-[#514b63]">
            Elige entre cinco idiomas y encuentra el curso que va con tus metas.
          </p>
          <div className="mt-7 flex items-center gap-4">
            <Link
              href="/cursos"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#5428d6] px-5 text-[#5428d6] transition-colors duration-150 hover:bg-[#5428d6] hover:text-white"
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

        <motion.ul
          className="-mx-5 -my-10 flex min-w-0 snap-x scroll-px-5 gap-5 overflow-x-auto px-5 py-10 [scrollbar-width:thin]"
          variants={stagger}
          {...inView}
        >
          {COURSES.map((course) => (
            <motion.li key={course.name} className="w-56 shrink-0 snap-start lg:w-auto lg:min-w-44 lg:flex-1" variants={rise}>
              <Link
                href="/cursos"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgb(65_30_110/0.1)] transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_14px_32px_rgb(65_30_110/0.16)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`/images/courses/${course.image}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 16vw, 14rem"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <span
                  className={`relative -mt-3.5 ml-4 w-fit rounded-lg px-3 py-1 text-xs text-[#2a2144] ${course.tone}`}
                  lang={course.native === "中文" ? "zh" : undefined}
                >
                  {course.native}
                </span>
                <h3 className="mt-3 px-4 text-lg leading-snug font-bold text-[#1b1633]">{course.name}</h3>
                <p className="mt-1.5 px-4 pb-5 text-sm leading-relaxed text-[#514b63]">{course.text}</p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </MotionConfig>
  );
}
