import { useState } from "react";
import { profile } from "../data";

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 no-print">
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-2)] opacity-20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="card mx-auto max-w-3xl p-8 text-center sm:p-12">
          <div className="relative mx-auto mb-6 h-28 w-28">
            <div
              aria-hidden="true"
              className="absolute inset-0 scale-110 rounded-full bg-[var(--accent)] opacity-30 blur-md"
            />
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-[var(--accent-2)] opacity-25 blur-md"
            />
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-[var(--surface)] shadow-xl">
              {imageFailed ? (
                <div className="flex h-full w-full items-center justify-center bg-[var(--accent)] text-3xl font-bold text-[var(--on-accent)]">
                  {profile.initials}
                </div>
              ) : (
                <img
                  src="/profile.jpeg"
                  alt={profile.name}
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted)] sm:text-lg">
            {profile.headline}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">{profile.city}</p>

          <div className="no-print mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary"
            >
              Print / Save as PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
