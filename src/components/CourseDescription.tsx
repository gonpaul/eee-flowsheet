import type { Course } from "../types";
import { sampleCourses } from "../lib/sampleData";
import { bigPictures } from "../lib/big-picture";

interface CourseDescriptionProps {
  course: Course | null;
}

export function CourseDescription({ course }: CourseDescriptionProps) {
  if (!course) return null;

  const prereqCourses = sampleCourses.filter((c) => course.prerequisites.includes(c.id));
  const dependentCourses = sampleCourses.filter((c) => c.prerequisites.includes(course.id));
  const bp = bigPictures[course.code];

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
      

      { !bp &&
      (
        <div className="prose prose-sm dark:prose-invert max-w-none bg-card/50 dark:bg-card-dark/50 rounded-xl p-6 border border-border/30 dark:border-border-dark/30">
          <div className="text-text dark:text-text-dark leading-relaxed whitespace-pre-wrap">
            {course.description}
          </div>
        </div>
      )}

      {prereqCourses.length > 0 && (
        <div className="mt-6">
          <h3 className="font-medium text-text-heading dark:text-text-heading-dark mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-prereq dark:bg-prereq-dark" />
            Prerequisites ({prereqCourses.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {prereqCourses.map((pc) => (
              <span
                key={pc.id}
                className="px-3 py-1.5 text-sm font-mono border-prereq dark:border-prereq-dark dark:bg-prereq-dark/10 bg-prereq-dark/5 shadow-[0_0_0_1px_var(--color-prereq)] border rounded-lg text-prereq hover:bg-prereq/15 transition-colors cursor-default"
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
                className="px-3 py-1.5 text-sm font-mono bg-dependent/10 border border-dependent/30 rounded-lg shadow-[0_0_0_1px_var(--color-dependent)] text-dependent-dark/80 dark:text-dependent hover:bg-dependent/20 transition-colors cursor-default"
              >
                {dc.code} — {dc.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Big Picture */}
      {(() => {
        if (!bp) return null;
        return (
          <div className="mt-4 pt-4 border-t border-border/30 dark:border-border-dark/30">
            <h3 className="text-lg font-semibold text-text-heading dark:text-text-heading-dark mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Big Picture
            </h3>

            <div className="space-y-4">
                <div className="bg-accent-bg/30 dark:bg-accent-bg-dark/30 border border-accent/20 rounded-xl p-5">
                  <div className="font-medium text-sm text-accent mb-2 uppercase tracking-wide">Core Takeaway</div>
                  <p className="text-text dark:text-text-dark leading-relaxed whitespace-pre-wrap">{bp.takeaway}</p>
                </div>
                {bp.mainTopics && bp.mainTopics.length > 0 && (
                  <div className="bg-card/50 dark:bg-card-dark/50 border border-border/30 rounded-xl p-5">
                    <div className="font-medium text-sm text-text-heading dark:text-text-heading-dark mb-3 uppercase tracking-wide">
                      Main Topics
                    </div>
                    <ul className="space-y-1.5">
                      {bp.mainTopics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2 text-text dark:text-text-dark text-sm leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="bg-card/50 dark:bg-card-dark/50 border border-border/30 rounded-xl p-5">
                  <div className="font-medium text-sm text-text-heading dark:text-text-heading-dark mb-2 uppercase tracking-wide">Why It Matters</div>
                  <p className="text-text dark:text-text-dark leading-relaxed whitespace-pre-wrap">{bp.whyMatters}</p>
                </div>
              </div>

              {bp.illustration && (
                <div className="w-full mt-4">
                  <div className="w-full mx-auto bg-card dark:bg-card-dark border border-border/30 rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={`/${bp.illustration}`}
                      alt={bp.illustrationAlt || `${course.name} diagram`}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
        );
      })()}
    </section>
  );
}