'use client';

import React from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md space-y-4 p-8 rounded-2xl bg-card-bg border border-card-border shadow-xl">
        <h2 className="text-xl font-bold text-red-500">Page Error</h2>
        <p className="text-xs text-muted-text">
          {error.message || 'An unexpected error occurred.'}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
        >
          Reload View
        </button>
      </div>
    </div>
  );
}
