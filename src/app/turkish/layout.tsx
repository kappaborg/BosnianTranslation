import { CourseProvider } from "@/components/course-context";

/** Everything under /turkish is the Turkish course: same site, its own language, letters, voice and accent colour. */
export default function TurkishLayout({ children }: { children: React.ReactNode }) {
  return (
    <CourseProvider id="tr">
      <div data-course="tr">{children}</div>
    </CourseProvider>
  );
}
