import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoursePlayer } from "@/components/teta/course-player";
import { getLmsCourse, lmsCourses } from "@/lib/tetaLmsData";

type CoursePlayerPageProps = {
  params: Promise<{ courseId: string }>;
};

export function generateStaticParams() {
  return lmsCourses.map(({ id }) => ({ courseId: id }));
}

export async function generateMetadata({
  params,
}: CoursePlayerPageProps): Promise<Metadata> {
  const { courseId } = await params;
  const course = getLmsCourse(courseId);

  return {
    title: course ? `${course.title} - Course Player` : "Course Not Found",
  };
}

export default async function CoursePlayerPage({
  params,
}: CoursePlayerPageProps) {
  const { courseId } = await params;
  const course = getLmsCourse(courseId);

  if (!course) {
    notFound();
  }

  return (
    <main className="bg-surface">
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
            TETA Learning Portal / Course Player
          </p>
          <h1 className="mt-3 max-w-4xl font-heading text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            {course.title}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Course player preview. Lesson progress is not saved to an account.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
        <CoursePlayer course={course} />
      </section>
    </main>
  );
}
