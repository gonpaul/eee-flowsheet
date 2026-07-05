import { useState } from "react";
import { SemesterTable } from "./components/SemesterTable";
import { CourseDescription } from "./components/CourseDescription";
import type { Course } from "./types";

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleCourseSelect = (course: Course | null) => {
    setSelectedCourse(course);
    if (course) {
      setTimeout(() => {
        document.getElementById("course-description")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-bg-dark p-6 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold text-text-heading dark:text-text-heading-dark">
          Course Flowsheet
        </h1>
        <p className="text-text dark:text-text-dark mt-1">
          Hover a course to see prerequisites (yellow) and dependents (blue). Click to view details.
        </p>
      </header>

      <main>
        <SemesterTable onCourseSelect={handleCourseSelect} />
        <CourseDescription course={selectedCourse} />
      </main>
    </div>
  );
}

export default App;