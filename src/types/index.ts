export interface Course {
  id: string;
  code: string;
  name: string;
  semester: number;
  credits: number;
  prerequisites: string[];
  isCore?: boolean;
  category?: 'faculty_mandatory' | 'faculty_elective' | 'specialty_mandatory' | 'specialty_elective';
  description: string;
}

export interface GraphData {
  prereqs: Map<string, string[]>;
  dependents: Map<string, string[]>;
}

export interface HighlightedCourses {
  prereqs: string[];
  dependents: string[];
}

export interface Semester {
  number: number;
  mandatory_qty: number;
  elective_qty: number;
  elective_courses: string[]; // course codes available as electives this semester
  total_courses: number;
  total_credits: number;
}

export interface BigPicture {
  courseCode: string;
  takeaway: string;
  mainTopics: string[];
  whyMatters: string;
  illustration?: string;
  illustrationAlt?: string;
}
