import { PrismaClient } from '@prisma/client';
import { CreateQuizDto } from '../types';

const prisma = new PrismaClient();

export const getAllQuizzes = () =>
  prisma.quiz.findMany({
    select: {
      id: true,
      title: true,
      createdAt: true,
      _count: { select: { questions: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

export const getQuizById = (id: number) =>
  prisma.quiz.findUnique({
    where: { id },
    include: {
      questions: {
        include: { options: true },
        orderBy: { order: 'asc' },
      },
    },
  });

export const createQuiz = (data: CreateQuizDto) =>
  prisma.quiz.create({
    data: {
      title: data.title,
      questions: {
        create: data.questions.map((q, i) => ({
          text: q.text,
          type: q.type,
          order: q.order ?? i,
          ...(q.options && q.options.length > 0 && {
            options: {
              create: q.options.map((o) => ({ text: o.text, isCorrect: o.isCorrect })),
            },
          }),
        })),
      },
    },
    include: {
      questions: {
        include: { options: true },
        orderBy: { order: 'asc' },
      },
    },
  });

export const deleteQuiz = (id: number) => prisma.quiz.delete({ where: { id } });
