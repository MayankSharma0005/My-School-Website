'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md space-y-4 p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <h2 className="text-2xl font-bold text-red-400">Something went wrong!</h2>
          <p className="text-sm text-slate-400">
            {error.message || 'A server-side error occurred while rendering the page.'}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
