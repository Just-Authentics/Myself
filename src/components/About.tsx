import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="card">
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Profile</h2>
          <p className="mt-4 leading-relaxed text-[var(--muted)]">
            {profile.about}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              "Fraud operations",
              "Customer service",
              "AI-assisted development",
            ].map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
