import { useState } from 'react';
import { useForm, useFieldArray, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/router';
import { createQuizSchema, type FormValues } from '../lib/schema';
import { quizApi } from '../services/api';
import Layout from '../components/Layout';
import QuestionField from '../components/QuestionField';

export default function CreatePage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(createQuizSchema),
    defaultValues: { title: '', questions: [] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'questions' });

  const addQuestion = () => append({ text: '', type: 'BOOLEAN', booleanCorrect: 'true', options: [] });

  const onSubmit = async (data: FormValues) => {
    setSubmitError('');
    try {
      const payload = {
        title: data.title,
        questions: data.questions.map((q, i) => ({
          text: q.text,
          type: q.type,
          order: i,
          options:
            q.type === 'BOOLEAN'
              ? [
                  { text: 'True', isCorrect: q.booleanCorrect === 'true' },
                  { text: 'False', isCorrect: q.booleanCorrect === 'false' },
                ]
              : q.type === 'CHECKBOX'
                ? q.options
                : undefined,
        })),
      };
      await quizApi.create(payload);
      router.push('/quizzes');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Quiz</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quiz Title</label>
            <input
              {...register('title')}
              placeholder="e.g. JavaScript Fundamentals"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Questions */}
          {fields.length > 0 && (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <QuestionField
                  key={field.id}
                  index={index}
                  control={control}
                  register={register}
                  clearErrors={clearErrors}
                  onRemove={() => remove(index)}
                  errors={errors.questions?.[index] as FieldErrors<FormValues['questions'][number]> | undefined}
                />
              ))}
            </div>
          )}

          {/* Array-level error (min 1 question) */}
          {errors.questions && !Array.isArray(errors.questions) && (
            <p className="text-red-500 text-sm">
              {(errors.questions as { message?: string }).message}
            </p>
          )}

          <button
            type="button"
            onClick={addQuestion}
            className="w-full border-2 border-dashed border-indigo-300 rounded-xl py-3 text-indigo-600 font-medium hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
          >
            + Add Question
          </button>

          {submitError && <p className="text-red-500 text-sm">{submitError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white rounded-xl py-3 font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Creating...' : 'Create Quiz'}
          </button>
        </form>
      </div>
    </Layout>
  );
}
