import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="eyebrow">Experience</p>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
          Work Experience
        </h2>

        <ol className="relative ml-2 mt-8 space-y-6 border-l border-[var(--border)]">
          {experience.map((job) => (
            <li key={`${job.company}-${job.duration}`} className="relative pl-6">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
              />
              <div className="card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="chip text-xs">{job.duration}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {job.company}
                </p>

                {job.link && (
                  <a
                    href={job.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost no-print mt-3 px-3 py-1.5 text-sm"
                  >
                    {job.link.label}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}

                {job.description && (
                  <p className="mt-3 text-[var(--muted)]">{job.description}</p>
                )}

                {job.highlights && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[var(--muted)]">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
