import type { QuizSummary, QuizDetail } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error((body as { message?: string }).message ?? 'Request failed');
  }
  if (res.status === 204) return null as T;
  return res.json() as Promise<T>;
}

export interface CreateOptionDto {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionDto {
  text: string;
  type: string;
  order: number;
  options?: CreateOptionDto[];
}

export interface CreateQuizDto {
  title: string;
  questions: CreateQuestionDto[];
}

export const quizApi = {
  getAll: () => request<QuizSummary[]>('/quizzes'),
  getById: (id: number) => request<QuizDetail>(`/quizzes/${id}`),
  create: (data: CreateQuizDto) =>
    request<QuizDetail>('/quizzes', { method: 'POST', body: JSON.stringify(data) }),
  remove: (id: number) => request<void>(`/quizzes/${id}`, { method: 'DELETE' }),
};
