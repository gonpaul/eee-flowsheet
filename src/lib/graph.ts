import type { Course, GraphData, HighlightedCourses } from "../types";

export class CourseGraph {
  private prereqs: Map<string, string[]> = new Map();
  private dependents: Map<string, string[]> = new Map();

  constructor(courses: Course[]) {
    this.buildGraph(courses);
  }

  private buildGraph(courses: Course[]): void {
    courses.forEach((course) => {
      this.prereqs.set(course.id, [...course.prerequisites]);
      course.prerequisites.forEach((prereqId) => {
        const existing = this.dependents.get(prereqId) || [];
        existing.push(course.id);
        this.dependents.set(prereqId, existing);
      });
    });
  }

  getHighlighted(courseId: string): HighlightedCourses {
    return {
      prereqs: this.prereqs.get(courseId) || [],
      dependents: this.dependents.get(courseId) || [],
    };
  }

  getGraphData(): GraphData {
    return {
      prereqs: new Map(this.prereqs),
      dependents: new Map(this.dependents),
    };
  }
}

export function createCourseGraph(courses: Course[]): CourseGraph {
  return new CourseGraph(courses);
}