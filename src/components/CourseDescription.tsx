import type { Course } from "../types";
import { sampleCourses } from "../lib/sampleData";

interface CourseDescriptionProps {
  course: Course | null;
}

export function CourseDescription({ course }: CourseDescriptionProps) {
  if (!course) return null;

  const prereqCourses = sampleCourses.filter((c) => course.prerequisites.includes(c.id));
  const dependentCourses = sampleCourses.filter((c) => c.prerequisites.includes(course.id));

  return (
    <section
      id="course-description"
      className="mt-8 pt-8 border-t border-border/30 dark:border-border-dark/30 animate-fade-in"
      aria-labelledby="course-description-title"
    >
      <header className="mb-6">
        <div className="flex flex-wrap items-baseline gap-3 mb-2">
          <h2 id="course-description-title" className="text-2xl font-semibold text-text-heading dark:text-text-heading-dark">
            {course.name}
          </h2>
          <span className="font-mono text-lg font-medium text-accent dark:text-accent-dark">{course.code}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-text dark:text-text-dark opacity-80">
          <span className="px-2 py-1 bg-accent-bg/50 dark:bg-accent-bg-dark/50 rounded text-accent dark:text-accent-dark font-medium">
            Semester {course.semester}
          </span>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
            {course.credits} credits
          </span>
        </div>
      </header>

      <div className="prose prose-sm dark:prose-invert max-w-none bg-card/50 dark:bg-card-dark/50 rounded-xl p-6 border border-border/30 dark:border-border-dark/30">
        <p className="text-text dark:text-text-dark leading-relaxed">{course.description}</p>
      </div>

      {prereqCourses.length > 0 && (
        <div className="mt-6">
          <h3 className="font-medium text-text-heading dark:text-text-heading-dark mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-prereq" />
            Prerequisites ({prereqCourses.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {prereqCourses.map((pc) => (
              <span
                key={pc.id}
                className="px-3 py-1.5 text-sm font-mono border-prereq bg-prereq/20 shadow-[0_0_0_1px_var(--color-prereq)] border rounded-lg text-prereq hover:bg-prereq/30 transition-colors cursor-default"
              >
                {pc.code} — {pc.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {dependentCourses.length > 0 && (
        <div className="mt-6">
          <h3 className="font-medium text-text-heading dark:text-text-heading-dark mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-dependent" />
            Unlocks ({dependentCourses.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {dependentCourses.map((dc) => (
              <span
                key={dc.id}
                className="px-3 py-1.5 text-sm font-mono bg-dependent/10 border border-dependent/30 rounded-lg shadow-[0_0_0_1px_var(--color-dependent)] text-dependent hover:bg-dependent/20 transition-colors cursor-default"
              >
                {dc.code} — {dc.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}