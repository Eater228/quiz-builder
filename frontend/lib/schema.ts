import { z } from 'zod';

export const optionSchema = z.object({
  text: z.string().min(1, 'Option text is required'),
  isCorrect: z.boolean(),
});

export const questionSchema = z
  .object({
    text: z.string().min(1, 'Question text is required'),
    type: z.enum(['BOOLEAN', 'INPUT', 'CHECKBOX']),
    booleanCorrect: z.enum(['true', 'false']).default('true'),
    options: z.array(optionSchema),
  })
  .refine((q) => q.type !== 'CHECKBOX' || q.options.length >= 2, {
    message: 'Add at least 2 options for a checkbox question',
    path: ['options'],
  })
  .refine(
    (q) => {
      if (q.type !== 'CHECKBOX') return true;
      return q.options.some((opt) => opt.isCorrect === true);
    },
    {
      message: 'At least one option must be marked correct',
      path: ['options']
    }
  )
  ;

export const createQuizSchema = z.object({
  title: z.string().min(1, 'Quiz title is required').max(200, 'Title is too long'),
  questions: z.array(questionSchema).min(1, 'Add at least one question'),
});

export type FormValues = z.infer<typeof createQuizSchema>;
