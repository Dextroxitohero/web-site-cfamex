import type { Metadata } from "next";
import { CourseHero } from "./CourseHero";
import { UpcomingCourses } from "./UpcomingCourses";
import { upcomingCourses } from "./upcomingCoursesData";
import { TeachersSection } from "./TeachersSection";
import { PlatformSection } from "./PlatformSection";
import { CourseEnrollmentBanner } from "./CourseEnrollmentBanner";

export const metadata: Metadata = {
  title: "Cursos",
  description: "Explora los cursos de inglés estadounidense, francés, alemán, chino mandarín e italiano de CFA MEX.",
};

export default function CursosPage() {
  return (
    <main id="contenido" className="flex-1">
      <CourseHero />
      <UpcomingCourses groups={upcomingCourses} />
      <TeachersSection />
      <PlatformSection />
      <CourseEnrollmentBanner />
    </main>
  );
}
