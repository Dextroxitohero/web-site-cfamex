import type { Metadata } from "next";
import { ContactHero } from "./ContactHero";
import { ContactForm } from "./ContactForm";
import { FrequentlyAskedQuestions } from "./FrequentlyAskedQuestions";
import { PaymentMethods } from "./PaymentMethods";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <main id="contenido" className="flex-1">
      <ContactHero />
      <PaymentMethods />
      <ContactForm />
      <FrequentlyAskedQuestions />
    </main>
  );
}
