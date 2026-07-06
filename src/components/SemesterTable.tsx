import { useState, useMemo } from "react";
import type { Course } from "../types";
import { CourseGraph } from "../lib/graph";
import { sampleCourses, semesters } from "../lib/sampleData";

export function SemesterTable({ onCourseSelect }: { onCourseSelect: (course: Course | null) => void }) {
  const graph = useMemo(() => new CourseGraph(sampleCourses), []);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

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

  // Create virtual courses for electives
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
  }, []);

  const getCellClass = (courseId: string, isElective: boolean) => {
    if (!hoveredId && !selectedId) {
      return "border-border/30 dark:border-border-dark/30";
    }
    if (courseId === hoveredId) {
      if (isElective) return "border-elective bg-elective-bg shadow-[0_0_0_1px_var(--color-elective)]";
      return "border-accent bg-accent-bg/30 shadow-[0_0_0_1px_var(--color-accent)]";
    }
    if (courseId === selectedId) {
      if (isElective) return "border-elective bg-elective-bg shadow-[0_0_0_1px_var(--color-elective)] ring-2 ring-elective";
      return "border-accent bg-accent-bg/30 shadow-[0_0_0_1px_var(--color-accent)] ring-2 ring-accent";
    }
    if (highlighted.prereqs.includes(courseId)) return "border-prereq bg-prereq/20 shadow-[0_0_0_1px_var(--color-prereq)]";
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

  return (
    <>
      <div className="overflow-x-hidden pb-4">
        <div className="grid grid-cols-[repeat(8,minmax(170px,1fr))] gap-1">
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
                        {/* {isElective && (course.id === hoveredId || course.id === selectedId) && (
                          <div className="text-xs text-elective dark:text-elective-dark mt-1 font-medium">
                            Elective Slot
                          </div>
                        )} */}
                      </div>
                      {/* <div className="text-xs text-text dark:text-text-dark opacity-70">
                        {course.credits} credits
                      </div> */}
                    </div>
                  )}
                </div>
              );
            })
          ))}
        </div>
      </div>

      {/* Legend - fixed bottom bar */}
      <div
        className="mx-auto max-w-[calc(8*200px+7*4px)] bg-white/90 dark:bg-bg-dark/90 backdrop-blur-sm border-t border-border/30 dark:border-border-dark/30 px-4 py-3 z-20"
        style={{ maxWidth: "calc(8*200px + 7*4px)" }}
      >
        <div className="flex flex-wrap pt-4 items-center justify-center gap-4 text-sm text-text dark:text-text-dark">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="w-5 h-5 rounded border-2 border-prereq bg-prereq/20 shadow-[0_0_0_1px_var(--color-prereq)]" />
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