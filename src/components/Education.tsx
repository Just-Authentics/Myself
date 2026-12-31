import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="eyebrow">Education</p>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
          Academic Qualification
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <div key={item.qualification} className="card">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold">{item.qualification}</h3>
                {item.score ? (
                  <span className="chip">{item.score}</span>
                ) : (
                  <span className="chip border-[var(--accent)] text-[var(--accent)]">
                    Pursuing
                  </span>
                )}
              </div>
              <p className="mt-2 text-[var(--muted)]">{item.institution}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {[item.board, item.date].filter(Boolean).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
