import Image from "next/image";
import Link from "next/link";

import { readPortfolioContent } from "@/lib/content-store";

const socials = [
  { key: "linkedin", label: "IN" },
  { key: "github", label: "GH" },
  { key: "facebook", label: "FB" },
  { key: "instagram", label: "IG" },
  { key: "discord", label: "DC" }
] as const;

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await readPortfolioContent();

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" className="text-sm font-medium tracking-[0.25em] text-mist/80">
            {content.hero.name.toUpperCase()}
          </Link>
          <nav className="hidden gap-6 text-sm text-mist/70 md:flex">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="section-shell grid gap-12 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-8">
          <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Available for internships and software roles
          </span>
          <div className="space-y-5">
            <p className="font-mono text-sm uppercase tracking-[0.35em] text-gold">
              {content.contact.location}
            </p>
            <h1
              className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl"
              style={{ fontFamily: '"Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif' }}
            >
              {content.hero.name}
            </h1>
            <p className="max-w-2xl text-2xl text-mist/85 sm:text-3xl">
              {content.hero.headline}
            </p>
            <p className="max-w-2xl text-lg leading-8 text-mist/68">
              {content.hero.subheadline}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate transition hover:translate-y-[-1px]"
            >
              {content.hero.ctaPrimaryLabel}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent/50 hover:text-accent"
            >
              {content.hero.ctaSecondaryLabel}
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">GPA</p>
              <p className="mt-2 text-3xl font-semibold text-white">3.963</p>
            </div>
            <div className="panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Focus</p>
              <p className="mt-2 text-lg font-semibold text-white">Full-Stack Systems</p>
            </div>
            <div className="panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Primary Stack</p>
              <p className="mt-2 text-lg font-semibold text-white">Next.js, Go, Node.js</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-accent/30 via-transparent to-gold/20 blur-3xl" />
          <div className="panel relative overflow-hidden p-4 shadow-glow">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate/80 p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem]">
                <Image
                  src={content.hero.image}
                  alt={content.hero.name}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">About</p>
          <p className="mt-6 text-lg leading-8 text-mist/80">{content.about}</p>
        </div>
        <div className="panel p-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Education</p>
          {content.education.map((item) => (
            <div key={item.school} className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{item.school}</h2>
                  <p className="mt-1 text-mist/70">{item.degree}</p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold">
                  {item.startDate} to {item.endDate}
                </p>
              </div>
              <p className="text-sm text-mist/60">{item.location}</p>
              {item.details.map((detail) => (
                <p key={detail} className="rounded-2xl border border-white/8 bg-white/5 p-4 text-sm text-mist/75">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Experience</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Work that sharpened delivery and communication.</h2>
          </div>
        </div>
        <div className="space-y-6">
          {content.experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="panel p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 text-lg text-mist/72">{item.company}</p>
                  <p className="mt-1 text-sm text-mist/50">{item.location}</p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
                  {item.startDate} to {item.endDate}
                </p>
              </div>
              <ul className="mt-6 grid gap-3 text-mist/75">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Skills</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {content.skills.map((group) => (
            <article key={group.category} className="panel p-7">
              <h3 className="text-xl font-semibold text-white">{group.category}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Projects</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Recent work across backend systems and product UX.</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {content.projects.map((project) => (
            <article key={project.title} className="panel flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-mist/65">{project.description}</p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.28em] text-gold">{project.year}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist/70">
                    {item}
                  </span>
                ))}
              </div>
              <ul className="mt-6 space-y-3 text-sm text-mist/72">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-sm font-semibold text-accent hover:text-gold"
              >
                Visit project
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell">
        <div className="panel grid gap-10 p-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Let&apos;s build something useful.</h2>
            <div className="mt-6 space-y-2 text-mist/70">
              <p>{content.contact.email}</p>
              <p>{content.contact.phone}</p>
              <p>{content.contact.location}</p>
            </div>
            <a
              href={`mailto:${content.contact.email}`}
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate"
            >
              Email Me
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map(({ key, label }) => (
              <a
                key={key}
                href={content.contact[key]}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/12 bg-white/5 font-mono text-sm text-white transition hover:border-accent/50 hover:text-accent"
                aria-label={key}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
