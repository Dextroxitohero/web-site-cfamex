"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { FaStar } from "react-icons/fa6";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { inView, rise, stagger } from "./reveal";

// Contenido de muestra tomado de la referencia de diseño.
// Sustituir por testimonios reales antes de publicar.
const TESTIMONIALS = [
  {
    name: "Valeria S.",
    image: "valeria",
    tone: "bg-[#f7b7d4]",
    quote: "Las clases son muy claras y fáciles de seguir. Ya me siento más segura al hablar.",
  },
  {
    name: "Carlos M.",
    image: "carlos",
    tone: "bg-[#9ed6f8]",
    quote: "Encontré un nuevo trabajo gracias a lo que aprendí aquí. Vale totalmente la pena.",
  },
  {
    name: "Daniela R.",
    image: "daniela",
    tone: "bg-[#f6d56b]",
    quote: "Flexible, práctico y muy motivador. ¡Me encanta estudiar aquí!",
  },
] as const;

const STARS = [1, 2, 3, 4, 5];

const doodle = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function TestimonialsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative isolate grid overflow-hidden bg-linear-to-r from-[#8457ec] to-[#9a74f3] px-[6%] text-white lg:grid-cols-[minmax(15rem,28%)_1fr] lg:gap-12"
        aria-labelledby="testimonios-titulo"
      >
        <svg
          className="absolute inset-x-0 -top-px h-[clamp(1.5rem,4vw,4rem)] w-full text-[#fdf9ff]"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 0h1440v30C1200 62 960 8 720 26S240 60 0 22Z" />
        </svg>

        <div className="pt-[clamp(4.5rem,9vw,7.5rem)] pb-10 lg:col-start-2 lg:self-center lg:pb-20">
          <h2
            id="testimonios-titulo"
            className="max-w-[16ch] text-[clamp(1.75rem,7vw,2.5rem)] leading-[1.12] font-extrabold tracking-[-0.03em] lg:text-[clamp(1.9rem,2.4vw,2.5rem)]"
          >
            Lo que dicen nuestros estudiantes
          </h2>

          <motion.ul className="mt-8 grid gap-5 md:grid-cols-3" variants={stagger} {...inView}>
            {TESTIMONIALS.map((item) => (
              <motion.li key={item.name} variants={rise}>
                <figure className="h-full rounded-2xl bg-white p-5 text-[#1b1633] shadow-[0_10px_28px_rgb(45_20_110/0.22)]">
                  <figcaption className="flex items-center gap-3">
                    <Image
                      src={`/images/testimonials/${item.image}.webp`}
                      alt=""
                      width={112}
                      height={112}
                      className={`size-13 shrink-0 rounded-full object-cover object-top ${item.tone}`}
                    />
                    <div>
                      <p className="text-sm font-bold">{item.name}</p>
                      <p className="mt-1 flex gap-0.5 text-[#f5b323]" role="img" aria-label="5 de 5 estrellas">
                        {STARS.map((star) => (
                          <FaStar key={star} aria-hidden="true" size={13} />
                        ))}
                      </p>
                    </div>
                  </figcaption>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#514b63]">“{item.quote}”</blockquote>
                </figure>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-72 self-end lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-16 lg:max-w-100"
          variants={rise}
          {...inView}
        >
          <div className="absolute inset-x-[-14%] top-[16%] bottom-0 -z-10 rounded-t-full bg-white/10" />
          <svg className="absolute top-[3%] left-[10%] w-[13%]" viewBox="0 0 48 48" {...doodle}>
            <path d="M8 34l13 6M20 12l9 13M41 4l2 15" />
          </svg>
          <div className="absolute top-[5%] left-[66%] flex flex-col items-center">
            <HandwrittenNote>
              ¡Sí se
              <br />
              puede!
            </HandwrittenNote>
            <svg className="mt-1 w-14" viewBox="0 0 64 28" {...doodle}>
              <path d="M4 8c7 3 14 3 21 0M46 25c-9-6-13-10-13-15a6.5 6.5 0 0 1 13-1.5A6.5 6.5 0 0 1 59 10c0 5-4 9-13 15Z" />
            </svg>
          </div>
          <Image
            src="/images/testimonials/estudiante-laptop.webp"
            alt=""
            width={753}
            height={810}
            sizes="(min-width: 1024px) 25rem, 18rem"
            className="block h-auto w-full"
          />
        </motion.div>
      </section>
    </MotionConfig>
  );
}
