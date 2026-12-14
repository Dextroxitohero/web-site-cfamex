"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";

const EASE = [0.23, 1, 0.32, 1] as const;

export function HomeHero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE },
        };

  return (
    <section className="relative w-full bg-[#fdecf7] pt-10 sm:pt-6 lg:pt-0" aria-labelledby="inicio-titulo">
      <Image
        src="/images/home/estudiante-escritorio.jpg"
        alt="Estudiante con audífonos sostiene una tableta frente a su escritorio."
        width={1024}
        height={576}
        priority
        sizes="100vw"
        className="block h-auto w-full"
      />

      <div className="flex flex-col px-[6%] py-10 lg:absolute lg:inset-y-0 lg:left-[6%] lg:w-[40%] lg:justify-center lg:p-0">
        <motion.div {...rise(0)}>
          <HandwrittenLabel>Cursos de idiomas</HandwrittenLabel>
        </motion.div>
        <motion.h1
          id="inicio-titulo"
          className="mt-5 text-[clamp(1.8rem,8.5vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1b1633] lg:text-[min(4vw,3.75rem)]"
          {...rise(0.08)}
        >
          Aprende un idioma,
          <br />
          abre tus <span className="hero-dreams">sueños</span>
        </motion.h1>
        <motion.p
          className="mt-7 max-w-[36ch] text-base leading-relaxed text-[#514b63] xl:text-lg"
          {...rise(0.16)}
        >
          Inglés, alemán, francés, italiano y chino mandarín para conectar con el mundo y abrir nuevas
          oportunidades.
        </motion.p>
        <motion.div className="mt-6" {...rise(0.24)}>
          <Link href="/cursos" className="hero-cta">
            Ver cursos
            <FiArrowRight aria-hidden="true" size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
