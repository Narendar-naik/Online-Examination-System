export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar?: string;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  points: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  duration: number; // in minutes
  totalPoints: number;
  startTime?: Date;
  endTime?: Date;
  isActive: boolean;
  createdBy: string;
  attempts: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  studentId: string;
  startedAt: Date;
  submittedAt?: Date;
  answers: Record<string, string | number>;
  score?: number;
  timeSpent: number;
  status: 'in-progress' | 'submitted' | 'timed-out';
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  score: number;
  totalPoints: number;
  percentage: number;
  answers: Record<string, string | number>;
  correctAnswers: Record<string, string | number>;
  timeSpent: number;
  submittedAt: Date;
}