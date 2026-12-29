"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="wrap problem">
      <h1>
        Something went <em>wrong.</em>
      </h1>
      <p>This page couldn’t load. Try it again or start from the homepage.</p>
      <div className="actions">
        <button className="button blue-btn" onClick={reset}>
          Try again
        </button>
        <a href="/" className="button outline">
          Homepage
        </a>
      </div>
    </main>
  );
}
