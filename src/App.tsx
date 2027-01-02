import { useEffect, useRef, useState } from "react";

const LINKS = {
  linkedin: "https://www.linkedin.com/in/prashant-j-rao/",
  github: "https://github.com/Just-Authentics",
  store: "https://justauthentics.com",
  pocket: "https://pocket-nu-wheat.vercel.app",
};

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0, w = 0, h = 0;
    const mouse = { x: -999, y: -999 };
    const pts = Array.from({ length: 90 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006,
      r: Math.random() * 2 + 0.6,
    }));
    const resize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);
    const move = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener("mousemove", move);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.14 && d > 0.001) { p.x += (dx / d) * 0.0016; p.y += (dy / d) * 0.0016; }
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(217,160,95,.75)";
        ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 0.11) {
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h);
          ctx.strokeStyle = `rgba(185,122,63,${(1 - d / 0.11) * 0.28})`;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("mousemove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  return <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className={`tilt ${className}`}>{children}</div>;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const ROLES = [
  { period: "Sep 2026 — Present", title: "Co-Founder", org: "Just Authentics LLP", place: "Mumbai",
    body: "Authentic designer and niche fragrance resale, built on the discipline I learned in bank fraud prevention: provenance checked, sourcing documented, no grey-area stock. I'm building the next storefront headless — a custom Next.js frontend with 3D product presentation, Shopify handling catalogue, cart, checkout and orders. First end-to-end test order completed 2 January 2027.",
    tags: ["E-commerce", "Shopify", "Next.js", "Luxury goods"] },
  { period: "Sep 2025 — Present", title: "Customer Service Specialist", org: "Concentrix", place: "Mumbai",
    body: "Supporting US healthcare members with health savings and Medicare-related queries, where accuracy and trust are not optional. Cleared IDP. Trained 25 agents to 100% throughput.",
    tags: ["Healthcare support", "Training", "Customer experience"] },
  { period: "Jan 2024 — May 2025", title: "Fraud Specialist II", org: "JPMorgan Chase", place: "Mumbai",
    body: "Customer Protection verifications at banking scale: separating the genuine customer from the convincing imitation, escalating emerging fraud trends, enabling peers. Commendations along the way.",
    tags: ["Fraud prevention", "Identity verification", "Risk"] },
  { period: "Dec 2022 — Jan 2024", title: "Advisor, Customer Relations", org: "Tech Mahindra Business Services", place: "Mumbai",
    body: "Customer relations for Three UK — the foundation years: listening properly, resolving account and service queries, learning what trust feels like from the other side of the line.",
    tags: ["Customer relations", "CRM"] },
];

const PROJECTS: { name: string; kind: string; body: string; href: string; cta: string; repo?: string }[] = [
  { name: "Just Authentics — 3D Storefront", kind: "Headless commerce · in build",
    body: "A custom Next.js storefront with 3D product presentation on a Shopify backbone. Full control of the experience; Shopify owns payments, orders and inventory. Cart → checkout → order proven end to end with a test order on 2 January 2027.",
    href: LINKS.store, cta: "Visit the store" },
  { name: "Pocket", kind: "Monthly budget tracker · live",
    body: "A deliberately simple budget app. Firebase handles sign-in only; your money data stays in your browser, keyed per user, with JSON/CSV export as the backup. Nothing fancy — on purpose.",
    href: LINKS.pocket, cta: "Open Pocket", repo: "https://github.com/Just-Authentics/Pocket" },
  { name: "Chums Tracker", kind: "Local-first PWA",
    body: "A private, local-first web app for tracking menstrual cycles and symptoms and predicting the next period. Installable, tested with Vitest, and designed so sensitive data never leaves the device.",
    href: "https://github.com/Just-Authentics/chums-tracker", cta: "View on GitHub" },
  { name: "Myself", kind: "This site",
    body: "The page you're reading: a scroll-driven, 3D-tilted, particle-lit personal site in the Just Authentics palette. React, Vite and Tailwind; no backend, no tracking, prints cleanly.",
    href: "https://github.com/Just-Authentics/Myself", cta: "View on GitHub" },
  { name: "Skills Hub", kind: "Private experiments",
    body: "A curated collection of AI-agent skills — the toolkit behind how I direct AI to build, review and ship. Private while it evolves.",
    href: LINKS.github, cta: "GitHub profile" },
];

const SKILLS = ["Fraud Prevention", "Fraud Detection", "Identity Verification", "E-commerce", "Shopify",
  "Entrepreneurship", "Customer Experience", "Financial Services", "Health Insurance", "Luxury Goods",
  "AI-Assisted Building", "Next.js", "React", "Training & Development", "CRM", "Paper Trading Research"];

export default function App() {
  const [dark, setDark] = useState(false);
  const [progress, setProgress] = useState(0);
  useReveal();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="progress-bar no-print fixed left-0 top-0 z-50 h-1 w-full" style={{ transform: `scaleX(${progress})`, background: "linear-gradient(90deg,var(--oxblood),var(--copper))" }} />
      <nav className="no-print fixed inset-x-0 top-0 z-40 backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--paper) 78%, transparent)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl font-semibold">Prashant <span style={{ color: "var(--copper)" }}>Rao</span></a>
          <div className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#story">Story</a><a href="#work">Work</a><a href="#projects">Projects</a><a href="#education">Education</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setDark(!dark)} aria-label="Toggle colour theme" className="chip">{dark ? "Light" : "Dark"}</button>
            <a className="btn btn-solid !px-4 !py-2 text-sm" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </nav>

      <header id="top" className="grain relative overflow-hidden" style={{ background: "radial-gradient(1100px 560px at 85% -10%, rgba(110,38,38,.55), transparent 60%), radial-gradient(800px 500px at -10% 110%, rgba(185,122,63,.35), transparent 55%), var(--espresso)", color: "#f6efe4" }}>
        <Particles />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-36 md:grid-cols-[1.25fr_.75fr] md:items-center">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[.3em]" style={{ color: "var(--copper2)" }}>Virar East · Mumbai · India</p>
            <h1 className="font-display text-5xl font-light leading-[1.04] md:text-7xl">
              I've spent my career answering one question:<br />
              <em className="font-semibold" style={{ color: "var(--copper2)" }}>is this real?</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed" style={{ color: "#e8dcc8" }}>
              Fraud prevention at JPMorgan Chase. Healthcare trust at Concentrix.
              Now co-founding <strong>Just Authentics</strong> — authentic fragrance in a
              counterfeit-prone market — and building its 3D storefront with AI.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="btn btn-solid" href="#projects">See what I'm building</a>
              <a className="btn" style={{ border: "1px solid rgba(246,239,228,.4)", color: "#f6efe4" }} href={LINKS.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6">
              {[{ n: 25, s: "", l: "agents trained to 100% throughput" },
                { n: 4, s: "", l: "industries, one thread: trust" },
                { n: 5, s: "", l: "projects shipped or in build" }].map((x) => (
                <div key={x.l}>
                  <dt className="sr-only">{x.l}</dt>
                  <dd className="font-display text-4xl font-semibold" style={{ color: "var(--copper2)" }}><Counter to={x.n} suffix={x.s} /></dd>
                  <dd className="mt-1 text-xs leading-snug" style={{ color: "#cbb99e" }}>{x.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Tilt className="floaty mx-auto w-full max-w-sm">
            <figure className="overflow-hidden rounded-[2rem] shadow-2xl" style={{ border: "1px solid rgba(217,160,95,.45)" }}>
              <img src="/profile.jpeg" alt="Portrait of Prashant Rao" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="depth flex items-center justify-between px-5 py-4" style={{ background: "rgba(18,12,8,.92)" }}>
                <span className="font-display text-lg">Prashant Jayant Rao</span>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--copper2)" }}>Est. Mumbai</span>
              </figcaption>
            </figure>
          </Tilt>
        </div>
        <div className="relative overflow-hidden border-t py-4" style={{ borderColor: "rgba(246,239,228,.18)" }} aria-hidden="true">
          <div className="marquee font-display text-xl italic" style={{ color: "rgba(246,239,228,.75)" }}>
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0">
                {["Fraud operations", "Authentic fragrance", "AI-assisted building", "Verified provenance", "Trust, checked"].map((t) => (
                  <span key={t} className="mx-6 flex items-center gap-6">{t}<span style={{ color: "var(--copper)" }}>✦</span></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section id="story" className="reveal py-24">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">The thread is trust.</h2>
          <div className="mt-8 grid gap-8 text-lg leading-relaxed md:grid-cols-2">
            <p>At a bank, the question was whether the person on the line was really the account holder.
               In healthcare support, it's whether a member can trust the answer about their money and care.
               In fragrance resale, it's whether the bottle is what the label claims.</p>
            <p>Same instinct, three industries. Now I point it at building: directing AI tools to ship real
               products — a headless 3D storefront, a budget tracker, a local-first health PWA — and testing
               every step myself before it counts as done. Alongside it, a BCA in AI &amp; ML, and paper-trading
               research for the love of forward testing.</p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Skills">
            {SKILLS.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
          <p className="text-muted mt-6 text-sm font-semibold">Languages — English · Hindi · Marathi</p>
        </section>

        <section id="work" className="py-10">
          <h2 className="reveal font-display text-4xl font-semibold md:text-5xl">Work, in order of becoming.</h2>
          <ol className="relative mt-14 space-y-10 border-l pl-8 hairline md:ml-4">
            {ROLES.map((r) => (
              <li key={r.org} className="reveal relative">
                <span className="timeline-dot absolute -left-[2.55rem] top-2 h-4 w-4 rounded-full" style={{ background: "var(--copper)" }} aria-hidden="true" />
                <article className="card rounded-3xl p-7">
                  <p className="text-xs font-bold uppercase tracking-[.22em]" style={{ color: "var(--copper)" }}>{r.period} · {r.place}</p>
                  <h3 className="font-display mt-2 text-3xl font-semibold">{r.title} <span className="text-muted font-light">— {r.org}</span></h3>
                  <p className="mt-3 max-w-3xl leading-relaxed">{r.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{r.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="py-24">
          <h2 className="reveal font-display text-4xl font-semibold md:text-5xl">Built, building, believed in.</h2>
          <p className="reveal text-muted mt-4 max-w-2xl text-lg">Every project from my GitHub, honestly labelled — live, in build, or private experiment.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Tilt key={p.name} className={i === 0 ? "md:col-span-2" : ""}>
                <article className="card h-full rounded-3xl p-8">
                  <p className="text-xs font-bold uppercase tracking-[.22em]" style={{ color: "var(--oxblood)" }}>{p.kind}</p>
                  <h3 className="font-display mt-2 text-3xl font-semibold">{p.name}</h3>
                  <p className="mt-3 leading-relaxed">{p.body}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a className="btn btn-solid !py-2.5 text-sm" href={p.href} target="_blank" rel="noreferrer">{p.cta}</a>
                    {p.repo && <a className="btn btn-ghost !py-2.5 text-sm" href={p.repo} target="_blank" rel="noreferrer">GitHub repo</a>}
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="education" className="reveal py-10">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Still studying the future.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: "BCA — AI & Machine Learning", s: "Vivekananda Global University", d: "Jan 2024 — Present. Pursued alongside full-time work and building Just Authentics." },
              { t: "HSC, Commerce — 78.15%", s: "Viva College, Virar West", d: "2018." },
              { t: "SSC — 80.55%", s: "John XXIII High School, Virar West", d: "2012." },
            ].map((e) => (
              <article key={e.t} className="card rounded-3xl p-7">
                <h3 className="font-display text-2xl font-semibold">{e.t}</h3>
                <p className="mt-1 font-bold" style={{ color: "var(--copper)" }}>{e.s}</p>
                <p className="text-muted mt-2">{e.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="reveal grain relative my-24 overflow-hidden rounded-[2.5rem] px-7 py-16 text-center" style={{ background: "var(--espresso)", color: "#f6efe4" }}>
          <h2 className="font-display mx-auto max-w-2xl text-4xl font-light md:text-5xl">Fraud operations. Authentic fragrance. <em style={{ color: "var(--copper2)" }}>AI-assisted building.</em></h2>
          <p className="mx-auto mt-5 max-w-xl" style={{ color: "#e8dcc8" }}>If you're hiring for trust-critical work, building in commerce, or just want to talk authenticity — my door is LinkedIn.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a className="btn btn-solid" href={LINKS.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            <a className="btn" style={{ border: "1px solid rgba(246,239,228,.4)", color: "#f6efe4" }} href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" style={{ border: "1px solid rgba(246,239,228,.4)", color: "#f6efe4" }} href={LINKS.store} target="_blank" rel="noreferrer">Just Authentics</a>
            <button className="btn no-print" style={{ border: "1px solid rgba(246,239,228,.4)", color: "#f6efe4" }} onClick={() => window.print()}>Print / save PDF</button>
          </div>
        </section>
      </main>

      <footer className="border-t py-10 hairline">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm">
          <p className="font-display text-lg">Prashant Jayant Rao</p>
          <p className="text-muted">Virar East, Mumbai · English / Hindi / Marathi</p>
          <div className="flex gap-5 font-semibold">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.store} target="_blank" rel="noreferrer">Store</a>
            <a href={LINKS.pocket} target="_blank" rel="noreferrer">Pocket</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
