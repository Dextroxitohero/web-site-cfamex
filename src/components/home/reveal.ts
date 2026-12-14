// Entrada al hacer scroll compartida por las secciones del inicio.
export const stagger = { show: { transition: { staggerChildren: 0.07 } } };

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] as const } },
};

export const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.25 },
} as const;
