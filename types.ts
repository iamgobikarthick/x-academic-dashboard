export type Grade = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Student {
  id: number;
  name: string;
  class: string;
  photoUrl: string;
  testName: string;
  subjects: {
    [subjectName: string]: number; // subject: score
  };
}

export const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'];
export const BRANCHES = ['Gorimedu, Salem'];
export const LEVELS = ['Secondary', 'Higher Secondary'];

export const getGrade = (score: number): Grade => {
  if (score >= 91) return 'A';
  if (score >= 81) return 'B';
  if (score >= 71) return 'C';
  if (score >= 61) return 'D';
  return 'E';
};
