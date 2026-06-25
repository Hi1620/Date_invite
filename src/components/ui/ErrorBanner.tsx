"use client";

import { useEffect, useState } from 'react';

export default function ErrorBanner() {
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const onError = (e: ErrorEvent) => {
      setErrors((s) => [...s, `Error: ${e.message} at ${e.filename}:${e.lineno}`]);
      // Also log to console for devtools
      console.error(e.error || e.message, e);
    };

    const onRejection = (e: PromiseRejectionEvent) => {
      setErrors((s) => [...s, `Unhandled Rejection: ${String(e.reason)}`]);
      console.error('Unhandled Rejection', e.reason);
    };

    const onRejectionHandler = (ev: Event) => onRejection(ev as PromiseRejectionEvent);

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejectionHandler);

    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejectionHandler);
    };
  }, []);

  if (errors.length === 0) return null;

  return (
    <div className="fixed left-4 top-4 z-[9999] max-w-md rounded-md bg-red-600/95 p-3 text-sm text-white shadow-lg">
      <div className="flex items-center justify-between">
        <strong>Client Errors</strong>
        <button
          onClick={() => setErrors([])}
          className="ml-4 rounded bg-white/10 px-2 py-1 text-xs"
        >
          Clear
        </button>
      </div>
      <ul className="mt-2 max-h-40 overflow-auto">
        {errors.map((err, i) => (
          <li key={i} className="truncate">
            {err}
          </li>
        ))}
      </ul>
    </div>
  );
}
