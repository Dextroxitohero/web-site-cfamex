import { LuBadgeCheck } from "react-icons/lu";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import styles from "./FrequentlyAskedQuestions.module.css";

const questions = [
  {
    question: "¿Cómo son las clases?",
    answer: "Las clases son en vivo. En nuestra plataforma puedes consultar los materiales, entregar tareas y hacer tus pagos.",
  },
  {
    question: "¿Qué pasa si no puedo asistir a una clase?",
    answer: "Grabamos todas las clases. Puedes ver la grabación para ponerte al día o repasar la lección cuando quieras.",
  },
  {
    question: "¿Cuánto dura el curso?",
    answer: "Cada nivel dura 4 meses, con 6 horas de clase en vivo a la semana.",
  },
  {
    question: "¿Recibo una certificación al terminar?",
    answer: "Sí. Al completar cada nivel, recibes una certificación oficial con equivalencia CENNI (SEP).",
  },
  {
    question: "¿Ofrecen clases para niños?",
    answer: "Por ahora, nuestros cursos están dirigidos a personas de 16 años en adelante.",
  },
  {
    question: "¿El curso incluye el examen de certificación?",
    answer: "No. El curso te prepara para el examen. Puedes presentarlo por separado en un centro de idiomas o una universidad de tu localidad.",
  },
  {
    question: "¿Quiénes imparten las clases?",
    answer: "Nuestros docentes son profesionales certificados o hablantes nativos del idioma que enseñan.",
  },
  {
    question: "Soy principiante, ¿puedo inscribirme?",
    answer: "Sí. Tenemos cursos que empiezan desde cero, así que puedes inscribirte sin conocimientos previos del idioma.",
  },
];

export function FrequentlyAskedQuestions() {
  return (
    <section id="preguntas-frecuentes" aria-labelledby="faq-title" className={styles.section}>
      <h2 id="faq-title">
        Preguntas <span className="hero-dreams">frecuentes<MarkerUnderline className="hero-marker" /></span>
      </h2>
      <ul className={styles.list}>
        {questions.map(({ question, answer }) => (
          <li key={question}>
            <LuBadgeCheck aria-hidden="true" className={styles.badge} />
            <div>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
