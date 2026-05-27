import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../../../components/Layout';
import { quizApi } from '../../../services/api';
import type { QuizDetail, Question } from '../../../types';

type Answer = string | string[];

function getCorrectAnswer(question: Question): Answer {
  if (question.type === 'BOOLEAN') {
    const correct = question.options.find((o) => o.isCorrect);
    return correct?.text.toLowerCase() ?? 'true';
  }
  if (question.type === 'CHECKBOX') {
    return question.options.filter((o) => o.isCorrect).map((o) => String(o.id));
  }
  return '';
}

function checkAnswer(question: Question, answer: Answer | undefined): boolean | null {
  if (answer === undefined || answer === '' || (Array.isArray(answer) && answer.length === 0))
    return null;
  if (question.type === 'INPUT') return null;
  if (question.type === 'BOOLEAN') {
    return answer === getCorrectAnswer(question);
  }
  if (question.type === 'CHECKBOX') {
    const correctIds = question.options
      .filter((o) => o.isCorrect)
      .map((o) => String(o.id))
      .sort();
    const selectedIds = [...(answer as string[])].sort();
    return JSON.stringify(correctIds) === JSON.stringify(selectedIds);
  }
  return null;
}

export default function TakeQuizPage() {
  const { query } = useRouter();
  const id = query.id as string;

  const [quiz, setQuiz] = useState<QuizDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!id) return;
    quizApi
      .getById(Number(id))
      .then(setQuiz)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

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

  const currentQuestion = quiz.questions[currentIndex];
  const isLast = currentIndex === quiz.questions.length - 1;

  const setAnswer = (qId: number, value: Answer) =>
    setAnswers((prev) => ({ ...prev, [qId]: value }));

  const toggleCheckbox = (qId: number, optionId: string) => {
    const current = (answers[qId] as string[]) || [];
    const updated = current.includes(optionId)
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];
    setAnswer(qId, updated);
  };

  // ── Results screen ──────────────────────────────────────────────
  if (finished) {
    const checkableQuestions = quiz.questions.filter((q) => q.type !== 'INPUT');
    const score = checkableQuestions.filter(
      (q) => checkAnswer(q, answers[q.id]) === true,
    ).length;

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
          <p className="text-2xl font-semibold text-indigo-600 mb-8">
            Score: {score} / {checkableQuestions.length}
          </p>

          <div className="space-y-4">
            {quiz.questions.map((q, i) => {
              const result = checkAnswer(q, answers[q.id]);
              return (
                <div
                  key={q.id}
                  className={`rounded-xl p-5 border-l-4 ${
                    result === true
                      ? 'border-green-400 bg-green-50'
                      : result === false
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-300 bg-white'
                  }`}
                >
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-1">
                    Question {i + 1}
                  </p>
                  <p className="font-medium text-gray-900 mb-3">{q.text}</p>

                  {(q.type === 'BOOLEAN' || q.type === 'CHECKBOX') && (
                    <div className="space-y-1 text-sm">
                      {q.options.map((opt) => {
                        const selected =
                          q.type === 'BOOLEAN'
                            ? answers[q.id] === opt.text.toLowerCase()
                            : ((answers[q.id] as string[]) || []).includes(String(opt.id));
                        return (
                          <div
                            key={opt.id}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                              opt.isCorrect
                                ? 'bg-green-100 text-green-800'
                                : selected
                                  ? 'bg-red-100 text-red-700'
                                  : 'text-gray-600'
                            }`}
                          >
                            <span className="font-bold w-4">
                              {opt.isCorrect ? '✓' : selected ? '✗' : '·'}
                            </span>
                            {opt.text}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'INPUT' && (
                    <p className="text-sm text-gray-500">
                      Your answer:{' '}
                      <span className="font-medium text-gray-900">
                        {(answers[q.id] as string) || '—'}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Layout>
    );
  }

  // ── Quiz taking screen ──────────────────────────────────────────
  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-10 px-4">
        <Link
          href="/quizzes"
          className="text-sm text-indigo-600 hover:underline mb-6 inline-block"
        >
          ← Back to quizzes
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{quiz.title}</h1>
        <p className="text-gray-400 text-sm mb-4">
          Question {currentIndex + 1} of {quiz.questions.length}
        </p>

        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-8">
          <div
            className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <p className="text-lg font-semibold text-gray-900 mb-6">{currentQuestion.text}</p>

          {currentQuestion.type === 'BOOLEAN' && (
            <div className="flex gap-3">
              {currentQuestion.options.map((opt) => {
                const value = opt.text.toLowerCase();
                const selected = answers[currentQuestion.id] === value;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswer(currentQuestion.id, value)}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-colors ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-indigo-300 text-gray-700'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'INPUT' && (
            <input
              value={(answers[currentQuestion.id] as string) || ''}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              placeholder="Type your answer..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          )}

          {currentQuestion.type === 'CHECKBOX' && (
            <div className="space-y-2">
              {currentQuestion.options.map((opt) => {
                const selected = ((answers[currentQuestion.id] as string[]) || []).includes(
                  String(opt.id),
                );
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleCheckbox(currentQuestion.id, String(opt.id))}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-colors flex items-center gap-3 ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-indigo-300 text-gray-700'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 shrink-0 rounded border-2 flex items-center justify-center text-xs ${
                        selected
                          ? 'border-indigo-500 bg-indigo-500 text-white'
                          : 'border-gray-300'
                      }`}
                    >
                      {selected && '✓'}
                    </span>
                    {opt.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {currentIndex > 0 && (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i - 1)}
              className="flex-1 py-3 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              ← Previous
            </button>
          )}

          {!isLast ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
            >
              Finish Quiz
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}
