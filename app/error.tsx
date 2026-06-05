"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-20 text-center">
      <h2>An error occurred while loading the data!</h2>
      <button onClick={() => reset()} className="mt-4 bg-indigo-600 text-white p-2 rounded">
        Try again
      </button>
    </div>
  );
}