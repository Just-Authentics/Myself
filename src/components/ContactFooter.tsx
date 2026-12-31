import { useState } from "react";
import { details, profile } from "../data";
import CopyButton from "./CopyButton";

export default function ContactFooter() {
  const [showFormal, setShowFormal] = useState(false);

  return (
    <section id="contact" className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="card">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            Get in touch
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Open to new opportunities and collaborations.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold">Email</p>
              <p className="mt-1 break-all text-sm text-[var(--muted)]">
                {profile.email}
              </p>
              <div className="no-print mt-2">
                <CopyButton text={profile.email} label="email" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Phone</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {profile.phone}
              </p>
              <div className="no-print mt-2">
                <CopyButton text={profile.phone} label="phone" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Location</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{profile.city}</p>
            </div>
          </div>

          <div className="no-print mt-6 flex flex-wrap gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profile.store}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Just Authentics store <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold">Languages</dt>
              <dd className="mt-1 text-sm text-[var(--muted)]">
                {details.languages.join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Nationality</dt>
              <dd className="mt-1 text-sm text-[var(--muted)]">
                {details.nationality}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Hobbies</dt>
              <dd className="mt-1 text-sm text-[var(--muted)]">
                {details.hobbies.join(", ")}
              </dd>
            </div>
          </dl>

          <div className="no-print mt-6">
            <button
              type="button"
              onClick={() => setShowFormal((value) => !value)}
              aria-expanded={showFormal}
              aria-controls="formal-details"
              className="btn-ghost"
            >
              {showFormal ? "Hide formal CV details" : "Formal CV Details"}
            </button>

            <div
              id="formal-details"
              data-formal
              className={`formal-details mt-4 ${showFormal ? "" : "hidden"}`}
            >
              <p className="text-sm">
                <span className="font-semibold">Full address:</span>{" "}
                {profile.fullAddress}
              </p>
              <p className="mt-4 text-sm italic">{details.declaration}</p>
              <p className="mt-2 text-sm">
                — {profile.name}, Virar East ({details.declarationDate})
              </p>
            </div>
          </div>
        </div>

        <footer className="no-print mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row">
          <p>&copy; 2026 {profile.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-ghost"
          >
            Print / Save as PDF
          </button>
        </footer>
      </div>
    </section>
  );
}
