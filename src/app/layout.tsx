import type { Metadata } from "next";
import { Caveat, Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// 500 para el texto; 700 y 800 solo para títulos.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

const dreams = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  variable: "--font-cfa-dreams",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "CFA MEX",
    template: "%s · CFA MEX",
  },
  description: "Centro de Formación Académica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth" className={`${poppins.variable} ${dreams.variable} h-full antialiased`}>
      <body id="inicio" className="flex min-h-full flex-col">
        <a className="cfa-skip" href="#contenido">
          Saltar al contenido
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
