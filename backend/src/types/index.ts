export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface CreateOptionDto {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionDto {
  text: string;
  type: QuestionType;
  order?: number;
  options?: CreateOptionDto[];
}

export interface CreateQuizDto {
  title: string;
  questions: CreateQuestionDto[];
}
