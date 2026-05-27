export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface Option {
  id: number;
  text: string;
  isCorrect: boolean;
  questionId: number;
}

export interface Question {
  id: number;
  text: string;
  type: QuestionType;
  order: number;
  quizId: number;
  options: Option[];
}

export interface QuizSummary {
  id: number;
  title: string;
  createdAt: string;
  _count: { questions: number };
}

export interface QuizDetail {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
}
