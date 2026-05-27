import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/quizzes" className="font-bold text-xl text-indigo-700 hover:text-indigo-900">
            Quiz Builder
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/quizzes"
              className="text-sm text-gray-600 hover:text-indigo-700 transition-colors"
            >
              All Quizzes
            </Link>
            <Link
              href="/create"
              className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              + Create Quiz
            </Link>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
