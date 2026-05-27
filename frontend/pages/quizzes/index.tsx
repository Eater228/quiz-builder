import { useEffect, useState } from 'react';
import Link from 'next/link';
import { quizApi } from '../../services/api';
import type { QuizSummary } from '../../types';
import Layout from '../../components/Layout';
import QuizCard from '../../components/QuizCard';
import DeletePopUp from '../../components/DeletePopUp';

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  useEffect(() => {
    quizApi
      .getAll()
      .then(setQuizzes)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleConfirmDelete = async () => {
    if (pendingDeleteId === null) return;
    try {
      await quizApi.remove(pendingDeleteId);
      setQuizzes((prev) => prev.filter((q) => q.id !== pendingDeleteId));
    } catch (err) {
      console.error(err);
    } finally {
      setPendingDeleteId(null);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-10 px-4">
        <div className="flex items-center justify-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">All Quizzes</h1>
        </div>

        {loading && (
          <p className="text-gray-400 text-center py-16">Loading...</p>
        )}

        {error && (
          <p className="text-red-500 text-center py-16">{error}</p>
        )}

        {!loading && !error && quizzes.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg mb-3">No quizzes yet.</p>
            <Link href="/create" className="text-indigo-600 hover:underline font-medium">
              Create your first quiz →
            </Link>
          </div>
        )}

        {quizzes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} onDelete={setPendingDeleteId} />
            ))}
          </div>
        )}
      </div>

      <DeletePopUp
        isOpen={pendingDeleteId !== null}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </Layout>
  );
}
