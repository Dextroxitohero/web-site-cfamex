import type { LANGUAGES } from "@/components/ui/LanguageFlag";

export type CourseGroup = {
  id: string;
  banner: string;
  language: (typeof LANGUAGES)[number][1];
  level: number;
  startDate: string;
  endDate: string;
  days: string[];
  startTime: string;
  endTime: string;
};

// Datos locales para la vista previa hasta conectar el listado de grupos.
const january = {
  banner: "/images/courses/enero.png",
  startDate: "2027-01-04",
  endDate: "2027-05-02",
};

export const upcomingCourses: CourseGroup[] = [
  {
    ...january, id: "1086-ING-1-03", language: "Inglés", level: 1,
    days: ["Martes", "jueves"], startTime: "20:00", endTime: "22:00",
  },
  {
    ...january, id: "1086-FRAN-1-02", language: "Francés", level: 1,
    days: ["Lunes", "miércoles"], startTime: "20:00", endTime: "22:00",
  },
  {
    ...january, id: "demo-de", language: "Alemán", level: 2,
    days: ["Lunes", "martes", "miércoles", "jueves", "viernes"], startTime: "18:00", endTime: "20:00",
  },
  {
    ...january, id: "demo-it", language: "Italiano", level: 1,
    days: ["Lunes", "miércoles", "viernes"], startTime: "17:00", endTime: "19:00",
  },
  {
    ...january, id: "demo-cn", language: "Chino", level: 1,
    days: ["Sábados"], startTime: "09:00", endTime: "13:00",
  },
];
