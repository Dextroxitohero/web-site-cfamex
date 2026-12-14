import type { Metadata } from "next";
import { Caveat, Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FluidButtons } from "@/components/ui/FluidButtons";
import "./globals.css";

// 500 para el texto, 600 para navegación y 700/800 para títulos.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

const dreams = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  variable: "--font-cfa-dreams",
});

// behavior "instant" porque <html> usa scroll suave y no queremos animación.
const SCROLL_TOP_SCRIPT = `(function(){
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  var top = function(){ if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" }); };
  top();
  addEventListener("pageshow", function(e){ if (e.persisted) top(); });
})();`;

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
        {/* Al abrir o recargar el sitio siempre se empieza arriba: el navegador
            no restaura la posición de scroll anterior. Va en línea para correr
            antes del primer pintado y evitar el salto. */}
        <script dangerouslySetInnerHTML={{ __html: SCROLL_TOP_SCRIPT }} />
        <a className="cfa-skip" href="#contenido">
          Saltar al contenido
        </a>
        <Navbar />
        {children}
        <Footer />
        <FluidButtons />
      </body>
    </html>
  );
}
