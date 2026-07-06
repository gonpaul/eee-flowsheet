import { useState, useMemo } from "react";
import type { Course } from "../types";
import { CourseGraph } from "../lib/graph";
import { sampleCourses, semesters } from "../lib/sampleData";

function getYearName(sem: number): string {
  if (sem <= 2) return "Freshman";
  if (sem <= 4) return "Sophomore";
  if (sem <= 6) return "Junior";
  return "Senior";
}

const SEMESTER_NAMES: Record<number, string> = {
  1: "1st Semester",
  2: "2nd Semester",
  3: "3rd Semester",
  4: "4th Semester",
  5: "5th Semester",
  6: "6th Semester",
  7: "7th Semester",
  8: "8th Semester",
};

export function SemesterTable({ onCourseSelect }: { onCourseSelect: (course: Course | null) => void }) {
  const graph = useMemo(() => new CourseGraph(sampleCourses), []);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileOpenSems, setMobileOpenSems] = useState<Set<number>>(new Set());

  const highlighted = hoveredId ? graph.getHighlighted(hoveredId) : { prereqs: [], dependents: [] };

  const coursesBySemester: Record<number, Course[]> = useMemo(() => {
    const grouped: Record<number, Course[]> = {};
    sampleCourses.forEach((course) => {
      if (!grouped[course.semester]) grouped[course.semester] = [];
      grouped[course.semester].push(course);
    });
    return grouped;
  }, []);

  const semesterNumbers = Array.from({ length: 8 }, (_, i) => i + 1);

  const electiveVirtualCourses: Record<number, Course[]> = useMemo(() => {
    const virtual: Record<number, Course[]> = {};
    semesters.forEach((sem) => {
      const electives: Course[] = [];
      const courses = coursesBySemester[sem.number];
      for (let i = 0; i < sem.elective_qty; i++) {
        const electives_desc = sem.elective_courses.map((ec) => {
          const course = courses?.find(c => c.code === ec);
          return course ? `\n\n${course.name} (${ec})\n${course.description}` : `\n${ec}`
        }).join('')
        electives.push({
          id: `elective-${sem.number}-${i}`,
          code: `ELECTIVE ${i + 1}`,
          name: `Elective Course ${i + 1}`,
          semester: sem.number,
          credits: 5,
          prerequisites: [],
          isCore: false,
          category: "faculty_elective",
          description: `Choose one elective from available options for Semester ${sem.number}.\n\nAvailable electives: ${electives_desc}.\n\nConsult your academic advisor for prerequisites and registration.`,
        });
      }
      virtual[sem.number] = electives;
    });
    return virtual;
  }, [coursesBySemester]);

  const getCellClass = (courseId: string, isElective: boolean) => {
    if (!hoveredId && !selectedId) {
      return "border-border/60 dark:border-border-dark/50";
    }
    if (courseId === hoveredId) {
      if (isElective) return "border-elective bg-elective-bg shadow-[0_0_0_1px_var(--color-elective)]";
      return "dark:border-accent border-accent/60 dark:bg-accent-bg/40 bg-accent/30 shadow-[0_0_0_1px_var(--color-accent)]";
    }
    if (courseId === selectedId) {
      if (isElective) return "border-elective bg-elective-bg shadow-[0_0_0_1px_var(--color-elective)] ring-2 ring-elective";
      return "border-accent/80 bg-accent-bg/20 bg-accent/20 shadow-[0_0_0_1px_var(--color-accent)] ring-1 ring-accent";
    }
    if (highlighted.prereqs.includes(courseId)) return "border-prereq dark:border-prereq-dark bg-prereq/40 dark:bg-prereq-dark/20 shadow-[0_0_0_1px_var(--color-prereq)]";
    if (highlighted.dependents.includes(courseId)) return "border-dependent bg-dependent/20 shadow-[0_0_0_1px_var(--color-dependent)]";
    return "border-border/30 dark:border-border-dark/30 opacity-40";
  };

  const handleClick = (course: Course) => {
    setSelectedId((prev) => (prev === course.id ? null : course.id));
    onCourseSelect(selectedId === course.id ? null : course);
  };

  const getSemesterCourses = (semNumber: number): Course[] => {
    const allCourses = coursesBySemester[semNumber] || [];
    const coreCourses = allCourses.filter((c) => c.isCore);
    const electiveCourses = electiveVirtualCourses[semNumber] || [];
    return [...coreCourses, ...electiveCourses];
  };

  const maxRows = Math.max(...semesters.map((sem) => getSemesterCourses(sem.number).length));

  const toggleMobileSem = (sem: number) => {
    setMobileOpenSems((prev) => {
      const next = new Set(prev);
      if (next.has(sem)) next.delete(sem);
      else next.add(sem);
      return next;
    });
  };

  return (
    <>
      {/* Mobile: collapsible semester list */}
      <div className="block md:hidden pb-4 space-y-2">
        {semesterNumbers.map((sem) => {
          const courses = getSemesterCourses(sem);
          const isOpen = mobileOpenSems.has(sem);
          return (
            <div key={`mobile-${sem}`} className="border-border dark:border-border-dark/30 rounded-xl overflow-hidden">
              <button
                className="w-full py-3 flex items-center justify-between bg-card/50 dark:bg-card-dark/50 text-left"
                onClick={() => toggleMobileSem(sem)}
              >
                <div>
                  <div className="text-sm font-semibold text-text-heading dark:text-text-heading-dark">{getYearName(sem)}</div>
                  <div className="text-xs text-text dark:text-text-dark opacity-70">{SEMESTER_NAMES[sem]}</div>
                </div>
                <svg
                  className={`w-5 h-5 text-text dark:text-text-dark transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isOpen && (
                <div className="border-t border-border pl-3 lg:pl-0 py-2 lg:py-0 dark:border-border-dark/30 divide-y divide-border dark:divide-border-dark/30">
                  {courses.map((course) => {
                    const isElective = !course.isCore;
                    return (
                      <div
                        key={course.id}
                        className={`lg:pl-0 transition-all duration-150 cursor-pointer ${getCellClass(course.id, isElective)}`}
                        onMouseEnter={() => setHoveredId(course.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleClick(course)}
                      >
                        <div className="font-mono font-medium text-sm text-text-heading dark:text-text-heading-dark mb-0.5">
                          {isElective && (course.id === hoveredId || course.id === selectedId) ? (
                            <span className="text-elective dark:text-elective-dark">{course.code}</span>
                          ) : (
                            course.code
                          )}
                        </div>
                        <div className="text-xs text-text dark:text-text-dark leading-snug break-words">
                          {!isElective ? course.name : ""}
                        </div>
                        <div className="text-[11px] text-text dark:text-text-dark opacity-60 mt-1">{course.credits} credits</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tablet + Desktop: horizontal scroll grid */}
      <div className="hidden md:block overflow-x-auto pb-4">
        <div className="grid grid-cols-[repeat(8,minmax(170px,1fr))] gap-1 min-w-[1360px]">
          {/* Year header row */}
          <div className="col-span-2 px-3 py-2 text-center font-semibold text-text-heading dark:text-text-heading-dark border-b border-border/30 dark:border-border-dark/30 sticky top-0 z-20 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm">
            Freshman
          </div>
          <div className="col-span-2 px-3 py-2 text-center font-semibold text-text-heading dark:text-text-heading-dark border-b border-border/30 dark:border-border-dark/30 sticky top-0 z-20 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm">
            Sophomore
          </div>
          <div className="col-span-2 px-3 py-2 text-center font-semibold text-text-heading dark:text-text-heading-dark border-b border-border/30 dark:border-border-dark/30 sticky top-0 z-20 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm">
            Junior
          </div>
          <div className="col-span-2 px-3 py-2 text-center font-semibold text-text-heading dark:text-text-heading-dark border-b border-border/30 dark:border-border-dark/30 sticky top-0 z-20 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm">
            Senior
          </div>

          {/* Semester header row */}
          {semesterNumbers.map((sem) => (
            <div
              key={`header-${sem}`}
              className="px-3 py-2 text-center font-medium text-text-heading dark:text-text-heading-dark border-b border-border/30 dark:border-border-dark/30 sticky top-[38px] z-10 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm"
            >
              Semester {sem}
            </div>
          ))}

          {/* Course grid rows */}
          {Array.from({ length: maxRows }, (_, rowIndex) => (
            semesterNumbers.map((sem) => {
              const courses = getSemesterCourses(sem);
              const course = courses[rowIndex];
              const isElective = course && !course.isCore;
              return (
                <div
                  key={`${sem}-${rowIndex}`}
                  className={`h-[170px] border transition-all duration-150 cursor-pointer ${course ? getCellClass(course.id, isElective) : "border-border/30 dark:border-border-dark/30"}`}
                  onMouseEnter={() => course && setHoveredId(course.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => course && handleClick(course)}
                >
                  {course && (
                    <div className="p-3 h-full flex flex-col justify-between">
                      <div>
                        <div className="font-mono font-medium text-text-heading dark:text-text-heading-dark mb-1">
                          {isElective && (course.id === hoveredId || course.id === selectedId) ? (
                            <span className="text-elective dark:text-elective-dark">{course.code}</span>
                          ) : (
                            course.code
                          )}
                        </div>
                        <div className="text-text dark:text-text-dark text-sm leading-snug wrap-break-word">
                          {!isElective ? course.name : ""}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mx-auto bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm border-t border-border/30 dark:border-border-dark/30 px-4 py-3 z-20">
        <div className="flex flex-wrap pt-4 items-center justify-center gap-4 text-sm text-text dark:text-text-dark">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="w-5 h-5 rounded border-2 border-prereq dark:border-prereq-dark bg-prereq/10 shadow-[0_0_0_1px_var(--color-prereq)]" />
            <span className="font-medium">Prerequisites</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="w-5 h-5 rounded border-2 border-dependent bg-dependent/20 shadow-[0_0_0_1px_var(--color-dependent)]" />
            <span className="font-medium">Dependents</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="w-5 h-5 rounded border-2 border-accent bg-accent-bg/30 shadow-[0_0_0_1px_var(--color-accent)]" />
            <span className="font-medium">Hovered / Selected</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="w-5 h-5 rounded border-2 border-elective bg-elective/20 shadow-[0_0_0_1px_var(--color-elective)]" />
            <span className="font-medium">Elective Slot</span>
          </div>
        </div>
      </div>
    </>
  );
}