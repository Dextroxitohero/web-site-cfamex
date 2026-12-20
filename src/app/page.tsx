import { CoursesSection } from "@/components/home/CoursesSection";
import { FutureSection } from "@/components/home/FutureSection";
import { HomeHero } from "@/components/home/HomeHero";
import { PricingSection } from "@/components/home/PricingSection";
import { NextCourseSection } from "@/components/home/NextCourseSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <main id="contenido" className="flex-1">
      <HomeHero />
      <CoursesSection />
      <TestimonialsSection />
      <PricingSection />
      <FutureSection />
      <NextCourseSection />
    </main>
  );
}
