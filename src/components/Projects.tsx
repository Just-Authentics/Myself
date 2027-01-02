import { project } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="card">
          <p className="eyebrow">Projects</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            Personal Projects
          </h2>

          <article className="mt-6">
            <h3 className="text-lg font-semibold">{project.name}</h3>
            <p className="mt-2 text-[var(--muted)]">{project.summary}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {project.approach}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="chip text-xs">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="no-print mt-4 flex flex-wrap gap-2">
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3 py-1.5 text-sm"
              >
                Live Demo <span aria-hidden="true">↗</span>
              </a>
              <a
                href={project.sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3 py-1.5 text-sm"
              >
                Source Code <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
