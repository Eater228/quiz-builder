import { Request, Response, NextFunction } from 'express';
import * as quizService from '../services/quiz.service';

export const getAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const quizzes = await quizService.getAllQuizzes();
    res.json(quizzes);
  } catch (err) {
    next(err);
  }
};

export const getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const quiz = await quizService.getQuizById(Number(req.params.id));
    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found' });
      return;
    }
    res.json(quiz);
  } catch (err) {
    next(err);
  }
};

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const quiz = await quizService.createQuiz(req.body);
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await quizService.deleteQuiz(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
