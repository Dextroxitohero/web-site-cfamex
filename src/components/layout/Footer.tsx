import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { FiArrowUp } from "react-icons/fi";
import styles from "./Footer.module.css";

const sections = [
  {
    title: "Ayuda",
    links: [
      { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
      { label: "Contáctanos", href: "/contacto" },
      { label: "Facturación", href: "/facturacion" },
    ],
  },
  {
    title: "Legales",
    links: [
      { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
      { label: "Aviso de privacidad", href: "/aviso-de-privacidad" },
    ],
  },
  {
    title: "Nosotros",
    links: [
      { label: "Quiénes somos", href: "/quienes-somos" },
      { label: "Misión y visión", href: "/mision-y-vision" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
] as const;

const paymentMethods = [
  { name: "Visa", file: "visa" },
  { name: "Mastercard", file: "master" },
  { name: "PayPal", file: "paypal" },
  { name: "OXXO", file: "oxxo" },
] as const;

export async function Footer() {
  "use cache";
  cacheLife("days");

  const year = new Intl.DateTimeFormat("es-MX", {
    year: "numeric",
    timeZone: "America/Mexico_City",
  }).format(new Date());

  return (
    <footer className={styles.footer}>
      <a href="#inicio" className={`${styles.backToTop} btn-soft`}>
        Volver al inicio
        <FiArrowUp aria-hidden="true" size={16} />
      </a>

      <div className={styles.content}>
        <Link href="/" className={styles.brand} aria-label="CFA MEX, inicio">
          <Image
            src="/brand/logo-cfa.png"
            alt="CFA MEX — Centro de Formación Académica"
            width={1169}
            height={354}
            unoptimized
          />
        </Link>

        {sections.map(({ title, links }) => (
          <nav key={title} className={styles.section} aria-label={title}>
            <h2 className={styles.heading}>{title}</h2>
            <ul className={styles.links}>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <section className={styles.payments} aria-labelledby="footer-payments">
          <h2 id="footer-payments" className={styles.heading}>Aceptamos</h2>
          <ul className={styles.paymentList}>
            {paymentMethods.map(({ name, file }) => (
              <li key={file}>
                <Image
                  src={`/images/payments/${file}.svg`}
                  alt={name}
                  width={57}
                  height={36}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={styles.bottom}>
        <p>© {year} CFA MEX. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
