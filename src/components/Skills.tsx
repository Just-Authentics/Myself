import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="card">
          <p className="eyebrow">Skills</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Skills</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
