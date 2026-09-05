"use client";

export default function NewsletterForm() {
  return (
    <form
      className="mt-4 flex items-center gap-2 rounded-[var(--r-pill)] border border-white/20 bg-white/10 p-1.5 backdrop-blur-lg"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        required
        placeholder="you@email.com"
        aria-label="Email address"
        className="w-full min-w-0 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="magnetic flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--clay-500)] text-[var(--pine-900)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </form>
  );
}
