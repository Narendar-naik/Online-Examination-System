import { Exam, Question, ExamAttempt, ExamResult } from '../types';

// Mock data for demo purposes
const mockQuestions: Question[] = [
  {
    id: '1',
    type: 'multiple-choice',
    question: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    points: 5,
    category: 'Geography',
    difficulty: 'easy'
  },
  {
    id: '2',
    type: 'multiple-choice',
    question: 'Which programming language is known for its use in web development?',
    options: ['Python', 'JavaScript', 'C++', 'Java'],
    correctAnswer: 1,
    points: 5,
    category: 'Technology',
    difficulty: 'medium'
  },
  {
    id: '3',
    type: 'true-false',
    question: 'The Earth is flat.',
    correctAnswer: 'false',
    points: 3,
    category: 'Science',
    difficulty: 'easy'
  },
  {
    id: '4',
    type: 'multiple-choice',
    question: 'What is 15 + 27?',
    options: ['40', '42', '45', '48'],
    correctAnswer: 1,
    points: 4,
    category: 'Mathematics',
    difficulty: 'easy'
  }
];

const mockExams: Exam[] = [
  {
    id: '1',
    title: 'General Knowledge Quiz',
    description: 'A comprehensive test covering various subjects',
    questions: mockQuestions,
    duration: 30,
    totalPoints: 17,
    isActive: true,
    createdBy: 'teacher1',
    attempts: 1
  },
  {
    id: '2',
    title: 'JavaScript Fundamentals',
    description: 'Test your knowledge of JavaScript basics',
    questions: mockQuestions.slice(1, 3),
    duration: 20,
    totalPoints: 8,
    isActive: true,
    createdBy: 'teacher1',
    attempts: 2
  }
];

export const examService = {
  getExams: (): Promise<Exam[]> => {
    return Promise.resolve(mockExams);
  },

  getExamById: (id: string): Promise<Exam | null> => {
    const exam = mockExams.find(e => e.id === id);
    return Promise.resolve(exam || null);
  },

  createExam: (exam: Omit<Exam, 'id'>): Promise<Exam> => {
    const newExam = { ...exam, id: Date.now().toString() };
    mockExams.push(newExam);
    return Promise.resolve(newExam);
  },

  getQuestions: (): Promise<Question[]> => {
    return Promise.resolve(mockQuestions);
  },

  createQuestion: (question: Omit<Question, 'id'>): Promise<Question> => {
    const newQuestion = { ...question, id: Date.now().toString() };
    mockQuestions.push(newQuestion);
    return Promise.resolve(newQuestion);
  },

  submitExam: (attempt: Omit<ExamAttempt, 'id'>): Promise<ExamResult> => {
    const exam = mockExams.find(e => e.id === attempt.examId);
    if (!exam) throw new Error('Exam not found');

    let score = 0;
    const correctAnswers: Record<string, string | number> = {};

    exam.questions.forEach(question => {
      correctAnswers[question.id] = question.correctAnswer;
      const userAnswer = attempt.answers[question.id];
      
      if (userAnswer === question.correctAnswer) {
        score += question.points;
      }
    });

    const result: ExamResult = {
      id: Date.now().toString(),
      examId: attempt.examId,
      studentId: attempt.studentId,
      score,
      totalPoints: exam.totalPoints,
      percentage: Math.round((score / exam.totalPoints) * 100),
      answers: attempt.answers,
      correctAnswers,
      timeSpent: attempt.timeSpent,
      submittedAt: new Date()
    };

    return Promise.resolve(result);
  }
};