import { useRouter } from 'next/router';
import Link from 'next/link';
import type { QuizSummary } from '../types';

interface Props {
  quiz: QuizSummary;
  onDelete: (id: number) => void;
}

export default function QuizCard({ quiz, onDelete }: Props) {
  const router = useRouter();

  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow flex flex-col gap-3 cursor-pointer"
      onClick={() => router.push(`/quizzes/${quiz.id}/take`)}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-gray-900 text-lg leading-snug line-clamp-2">
          {quiz.title}
        </h2>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(quiz.id);
          }}
          aria-label="Delete quiz"
          className="shrink-0 text-gray-300 hover:text-red-500 transition-colors mt-0.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <p className="text-sm text-gray-500">
        {quiz._count.questions} question{quiz._count.questions !== 1 ? 's' : ''}
      </p>

      <Link
        href={`/quizzes/${quiz.id}`}
        onClick={(e) => e.stopPropagation()}
        className="text-sm text-indigo-600 font-medium hover:text-indigo-800 hover:underline mt-auto"
      >
        View details →
      </Link>
    </div>
  );
}
