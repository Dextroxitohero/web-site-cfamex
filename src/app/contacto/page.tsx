import type { Metadata } from "next";
import { ContactHero } from "./ContactHero";
import { PaymentMethods } from "./PaymentMethods";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <main id="contenido" className="flex-1">
      <ContactHero />
      <PaymentMethods />
    </main>
  );
}
