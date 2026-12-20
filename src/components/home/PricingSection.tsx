import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { PiNotePencilDuotone, PiExamDuotone, PiMedalDuotone, PiBooksDuotone } from "react-icons/pi";
import { LuGraduationCap, LuSparkles } from "react-icons/lu";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./PricingSection.module.css";

const plans = [
  { name: "Sin beca", weekly: 700, icon: LuGraduationCap, scholarship: false },
  { name: "Con beca", weekly: 200, icon: LuSparkles, scholarship: true },
];

const fees = [
  { label: "Inscripción", icon: PiNotePencilDuotone, regular: "$1,500", scholarship: "$399" },
  { label: "Examen de ubicación", icon: PiExamDuotone, regular: "$150", scholarship: null },
  { label: "Diploma", icon: PiMedalDuotone, regular: "$800", scholarship: null },
  { label: "Material", icon: PiBooksDuotone, regular: "$400", scholarship: null },
];

export function PricingSection() {
  return (
    <section id="planes" className={styles.section} aria-labelledby="planes-title">
      <h2 id="planes-title">
        Planes de <span className="hero-dreams">pago<MarkerUnderline className="hero-marker" /></span>
      </h2>
      <p>Compara el pago semanal y los costos de cada plan en pesos mexicanos.</p>
      <svg aria-hidden="true" className={styles.wave} viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path d="M-30 300C320 -390 680 820 1470 85" fill="none" stroke="#eadeff" strokeWidth="64" />
      </svg>
      <div className={styles.grid}>
        {plans.map(({ name, weekly, icon: Icon, scholarship }) => (
          <article key={name} className={scholarship ? styles.featured : undefined}>
            {scholarship && <p className={styles.banner}>Ahorras ${plans[0].weekly - weekly} MXN por semana</p>}
            <div className={styles.card}>
              <h3><Icon aria-hidden="true" />{name}</h3>
              <p className={styles.price}><strong>${weekly}</strong> MXN por semana</p>
              <a href="https://cfamex-plataforma.com/pre-registro" className="btn-soft" aria-label={`Inscribirme ${name.toLowerCase()}`}>
                Inscribirme <FiArrowUpRight aria-hidden="true" />
              </a>
              <dl>
                {fees.map(({ label, icon: FeeIcon, regular, scholarship: discounted }) => (
                  <div key={label}>
                    <dt><span><FeeIcon aria-hidden="true" /></span>{label}</dt>
                    <dd>
                      {scholarship && discounted === null ? (
                        <span className={styles.free}><FiCheck aria-hidden="true" /> Gratis</span>
                      ) : scholarship ? discounted : regular}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
