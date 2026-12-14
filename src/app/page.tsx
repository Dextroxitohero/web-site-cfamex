import { CoursesSection } from "@/components/home/CoursesSection";
import { HomeHero } from "@/components/home/HomeHero";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <main id="contenido" className="flex-1">
      <HomeHero />
      <CoursesSection />
      <TestimonialsSection />
    </main>
  );
}
