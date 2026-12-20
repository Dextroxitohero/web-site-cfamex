import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { FiArrowUp } from "react-icons/fi";
import { contactChannels } from "./contactChannels";
import { SectionLink } from "./SectionLink";
import styles from "./Footer.module.css";

const sections = [
  {
    title: "Ayuda",
    links: [
      { label: "Preguntas frecuentes", href: "/contacto#preguntas-frecuentes" },
      { label: "444 193 7398", href: "tel:+524441937398" },
      { label: "controlescolar@cfamex.com", href: contactChannels.email.href },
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
      { label: "Misión y visión", href: "/quienes-somos#mision" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
] as const;

const { instagram, facebook, whatsapp, email } = contactChannels;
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
        <div className={styles.brand}>
          <Link href="/" aria-label="CFA MEX, inicio">
            <Image
              src="/brand/logo-cfa.png"
              alt="CFA MEX — Centro de Formación Académica"
              width={1169}
              height={354}
              unoptimized
            />
          </Link>
        </div>

        {sections.map(({ title, links }) => (
          <nav key={title} className={styles.section} aria-label={title}>
            <h2 className={styles.heading}>{title}</h2>
            <ul className={styles.links}>
              {links.map(({ label, href }) => (
                <li key={label}>
                  {href.startsWith("tel:") || href.startsWith("mailto:") ? (
                    <a href={href}>{label}</a>
                  ) : href.includes("#") ? (
                    <SectionLink href={href} label={label} />
                  ) : (
                    <Link href={href}>{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={styles.payments}>
          <h2 className={styles.heading} id="footer-socials">Síguenos en</h2>
          <nav aria-labelledby="footer-socials" className={styles.socials}>
            {[instagram, facebook, whatsapp, email].map(({ id, name, href, icon: Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={name}
                title={name}
                target={id === "email" ? undefined : "_blank"}
                rel={id === "email" ? undefined : "noopener noreferrer"}
              >
                {id === "email" ? <Icon aria-hidden="true" /> : (
                  <Image src={`/images/social/${id}.png`} alt="" width={36} height={36} unoptimized />
                )}
              </a>
            ))}
          </nav>
          <section aria-labelledby="footer-payments">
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
      </div>

      <div className={styles.bottom}>
        <p>© {year} CFA MEX. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
