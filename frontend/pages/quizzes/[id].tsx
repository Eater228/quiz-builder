import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { quizApi } from '../../services/api';
import type { QuizDetail, QuestionType } from '../../types';
import Layout from '../../components/Layout';

const TYPE_BADGE: Record<QuestionType, { label: string; className: string }> = {
  BOOLEAN: { label: 'Boolean', className: 'bg-blue-100 text-blue-700' },
  INPUT: { label: 'Input', className: 'bg-green-100 text-green-700' },
  CHECKBOX: { label: 'Checkbox', className: 'bg-purple-100 text-purple-700' },
};

export default function QuizDetailPage() {
  const { query } = useRouter();
  const [quiz, setQuiz] = useState<QuizDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!query.id) return;
    quizApi
      .getById(Number(query.id))
      .then(setQuiz)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query.id]);

  if (loading) {
    return (
      <Layout>
        <p className="text-gray-400 text-center py-20">Loading...</p>
      </Layout>
    );
  }

  if (error || !quiz) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-red-500 mb-4">{error || 'Quiz not found.'}</p>
          <Link href="/quizzes" className="text-indigo-600 hover:underline">
            ← Back to quizzes
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-10 px-4">
        <Link
          href="/quizzes"
          className="text-sm text-indigo-600 hover:underline mb-6 inline-block"
        >
          ← Back to quizzes
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-1">{quiz.title}</h1>
        <p className="text-gray-400 text-sm mb-8">
          {quiz.questions.length} question{quiz.questions.length !== 1 ? 's' : ''}
        </p>

        <div className="space-y-5">
          {quiz.questions.map((q, i) => {
            const badge = TYPE_BADGE[q.type];
            return (
              <div key={q.id} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-400 text-sm font-medium">Q{i + 1}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>

                <p className="font-medium text-gray-900 mb-3">{q.text}</p>

                {q.type === 'BOOLEAN' && (
                  <div className="space-y-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt.id}
                        className="flex items-center gap-2 text-sm text-gray-600 cursor-default"
                      >
                        <input
                          type="radio"
                          disabled
                          defaultChecked={opt.isCorrect}
                          className="accent-indigo-600"
                        />
                        <span className={opt.isCorrect ? 'font-medium text-green-700' : ''}>
                          {opt.text}
                        </span>
                        {opt.isCorrect && (
                          <span className="text-green-600 text-xs">✓ correct</span>
                        )}
                      </label>
                    ))}
                  </div>
                )}

                {q.type === 'INPUT' && (
                  <input
                    type="text"
                    disabled
                    placeholder="Free text answer..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-400"
                  />
                )}

                {q.type === 'CHECKBOX' && (
                  <div className="space-y-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt.id}
                        className="flex items-center gap-2 text-sm text-gray-600 cursor-default"
                      >
                        <input
                          type="checkbox"
                          disabled
                          defaultChecked={opt.isCorrect}
                          className="accent-indigo-600 rounded"
                        />
                        <span className={opt.isCorrect ? 'font-medium text-green-700' : ''}>
                          {opt.text}
                        </span>
                        {opt.isCorrect && (
                          <span className="text-green-600 text-xs">✓</span>
                        )}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
