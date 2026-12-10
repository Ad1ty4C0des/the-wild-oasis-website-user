"use client";

export default function Error({ error, reset }) {
  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl">
      <h1 className="text-display-s">Something went wrong</h1>
      <p className="lead mt-lg text-ink-2">{error.message}</p>
      <button type="button" className="btn mt-xl" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
