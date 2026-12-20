export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/cursos", label: "Cursos" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/convenios", label: "Convenios" },
  { href: "/contacto", label: "Contacto" },
] as const;

const subject = encodeURIComponent("Solicitud de suscripción");
const body = encodeURIComponent("Hola, quiero recibir novedades sobre los cursos de CFA MEX. Gracias.");
export const SUBSCRIBE_URL = `mailto:controlescolar@cfamex.com?subject=${subject}&body=${body}`;
