import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { readPortfolioContent } from "@/lib/content-store";
import { getSkillPresentation } from "@/lib/skill-icons";

const socials = [
  { key: "linkedin", label: "IN" },
  { key: "github", label: "GH" },
  { key: "facebook", label: "FB" },
  { key: "instagram", label: "IG" },
  { key: "discord", label: "DC" }
] as const;

function SkillIcon({ skill }: { skill: string }) {
  const icon = getSkillPresentation(skill);

  if (icon.path) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill={icon.color ?? "currentColor"}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const fallbackPaths: Record<string, string> = {
    SQL: "M4 6.5C4 4.57 7.58 3 12 3s8 1.57 8 3.5S16.42 10 12 10 4 8.43 4 6.5Zm0 5C4 13.43 7.58 15 12 15s8-1.57 8-3.5V17.5C20 19.43 16.42 21 12 21s-8-1.57-8-3.5V11.5Zm2 0v6c.55.56 2.55 1.5 6 1.5s5.45-.94 6-1.5v-6c-1.7 1.03-4.11 1.5-6 1.5s-4.3-.47-6-1.5Z",
    Heroku: "M7 3h10l4 4v14H3V3h4Zm1.5 4V5H6v2h2.5Zm3 0V5H9v2h2.5Zm4.5 0V5H13v2H16Zm-7.2 4.6L7 15.8h2.3l1.1-2.4 1.1 2.4H14l-1.8-4.2L14 8h-2.3l-1.1 2.4L9.5 8H7.2l1.8 3.6Z",
    "RESTful Web Services": "M4 12a8 8 0 0 1 8-8v3l4-4-4-4v3C5.93-2 1 2.93 1 9h3Zm19 3h-3a8 8 0 0 1-8 8v-3l-4 4 4 4v-3c6.07 0 11-4.93 11-11Z",
    "Full-Stack Development": "M3 5h8v6H3V5Zm10 0h8v6h-8V5ZM3 13h8v6H3v-6Zm12 1h2v2h-2v2h-2v-2h-2v-2h2v-2h2v2Z",
    "API Design and Optimization": "M6 7h7V5H6a4 4 0 0 0 0 8h2v-2H6a2 2 0 1 1 0-4Zm12 4h-7v2h7a4 4 0 1 0 0-8h-2v2h2a2 2 0 1 1 0 4Zm-9-1h6v4H9v-4Z",
    "Problem Solving": "M12 2a7 7 0 0 1 4 12.74V17a2 2 0 0 1-2 2h-1v3h-2v-3h-1a2 2 0 0 1-2-2v-2.26A7 7 0 0 1 12 2Zm-1 16h2v-1h-2v1Zm1-14a5 5 0 0 0-3 9l.5.38V15h5v-1.62l.5-.38A5 5 0 0 0 12 4Z",
    "Technical Mentoring": "M12 3 2 8l10 5 8-4v6h2V8L12 3Zm-6 8.5V16c0 2.21 2.69 4 6 4s6-1.79 6-4v-4.5l-6 3-6-3Z"
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d={fallbackPaths[skill] ?? fallbackPaths["Problem Solving"]} />
    </svg>
  );
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await readPortfolioContent();

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-50 border-b hairline bg-[color:var(--page-bg)]/78 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <Link
            href="/"
            className="text-sm font-medium tracking-[0.22em] text-[color:var(--muted-strong)]"
          >
            {content.hero.name.toUpperCase()}
          </Link>
          <div className="flex items-center gap-6">
            <nav className="hidden gap-6 text-sm text-[color:var(--muted)] md:flex">
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
            <a
              href={content.hero.resumeFile}
              download
              className="hidden items-center gap-2 rounded-full border hairline bg-[color:var(--surface-faint)] px-4 py-2 text-sm font-medium text-[color:var(--muted-strong)] transition hover:border-[color:var(--accent-soft)] hover:text-[color:var(--text-strong)] sm:inline-flex"
            >
              {content.hero.resumeLabel}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v11" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="section-shell grid gap-12 pt-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <span className="inline-flex rounded-full border border-[color:var(--accent-soft)] bg-[color:var(--surface-faint)] px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-[color:var(--accent-fill)]">
            Available for internships and software roles
          </span>
          <div className="space-y-5">
            <p className="font-mono text-sm uppercase tracking-[0.35em] text-[color:var(--gold)]">
              {content.contact.location}
            </p>
            <h1
              className="max-w-3xl text-5xl font-semibold leading-tight text-[color:var(--text-strong)] sm:text-6xl"
              style={{ fontFamily: '"Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif' }}
            >
              {content.hero.name}
            </h1>
            <p className="max-w-2xl text-2xl text-[color:var(--muted-strong)] sm:text-3xl">
              {content.hero.headline}
            </p>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
              {content.hero.subheadline}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[color:var(--accent-fill)] px-6 py-3 text-sm font-semibold text-[color:var(--page-bg)] transition hover:translate-y-[-1px]"
            >
              {content.hero.ctaPrimaryLabel}
            </a>
            <a
              href="#contact"
              className="rounded-full border hairline px-6 py-3 text-sm font-semibold text-[color:var(--text-strong)] transition hover:border-[color:var(--accent-soft)] hover:text-[color:var(--accent-fill)]"
            >
              {content.hero.ctaSecondaryLabel}
            </a>
          </div>
          <div className="grid gap-5 border-t hairline pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[color:var(--accent-fill)]">
                GPA
              </p>
              <p className="mt-2 text-3xl font-semibold text-[color:var(--text-strong)]">
                3.963
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[color:var(--accent-fill)]">
                Focus
              </p>
              <p className="mt-2 text-lg font-semibold text-[color:var(--text-strong)]">
                Full-Stack Systems
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[color:var(--accent-fill)]">
                Primary Stack
              </p>
              <p className="mt-2 text-lg font-semibold text-[color:var(--text-strong)]">
                Next.js, Go, Node.js
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-[18rem]">
          <div className="absolute inset-4 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
          <div className="relative overflow-hidden rounded-full border hairline bg-[color:var(--surface-faint)] p-3">
            <div className="relative aspect-square overflow-hidden rounded-full">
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
      </section>

      <section id="about" className="section-shell grid gap-10 border-t hairline lg:grid-cols-[1.05fr_0.95fr]">
        <div className="pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
            About
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--muted-strong)]">
            {content.about}
          </p>
        </div>
        <div className="pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
            Education
          </p>
          {content.education.map((item) => (
            <div key={item.school} className="mt-6 space-y-4 border-l hairline pl-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-[color:var(--text-strong)]">
                    {item.school}
                  </h2>
                  <p className="mt-1 text-[color:var(--muted)]">{item.degree}</p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]">
                  {item.startDate} to {item.endDate}
                </p>
              </div>
              <p className="text-sm text-[color:var(--muted)]">{item.location}</p>
              {item.details.map((detail) => (
                <p key={detail} className="text-sm leading-7 text-[color:var(--muted-strong)]">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell border-t hairline">
        <div className="mb-10 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
            Experience
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[color:var(--text-strong)]">
            Work that sharpened delivery and communication.
          </h2>
        </div>
        <div className="space-y-10">
          {content.experience.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="grid gap-5 border-l hairline pl-6 lg:grid-cols-[0.34fr_1fr]"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-[color:var(--text-strong)]">
                  {item.role}
                </h3>
                <p className="text-lg text-[color:var(--muted-strong)]">{item.company}</p>
                <p className="text-sm text-[color:var(--muted)]">{item.location}</p>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]">
                  {item.startDate} to {item.endDate}
                </p>
              </div>
              <ul className="grid gap-3 text-[color:var(--muted-strong)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="border-b hairline pb-3 leading-7">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell border-t hairline">
        <div className="pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
            Skills
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[color:var(--text-strong)]">
            Tools and technologies I actually use.
          </h2>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {content.skills.map((group) => (
            <article key={group.category} className="border-t hairline pt-5">
              <h3 className="text-xl font-semibold text-[color:var(--text-strong)]">
                {group.category}
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-2xl bg-[color:var(--surface-faint)] px-4 py-3 text-sm text-[color:var(--muted-strong)]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--surface-soft)] text-[color:var(--text-strong)]">
                      <SkillIcon skill={skill} />
                    </span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell border-t hairline">
        <div className="pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
            Projects
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[color:var(--text-strong)]">
            Recent work across backend systems and product UX.
          </h2>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {content.projects.map((project) => (
            <article key={project.title} className="border-t hairline pt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[color:var(--text-strong)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                    {project.description}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]">
                  {project.year}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border hairline px-3 py-1 text-xs text-[color:var(--muted-strong)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-[color:var(--muted-strong)]">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="border-b hairline pb-3">
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-sm font-semibold text-[color:var(--accent-fill)] hover:text-[color:var(--gold)]"
              >
                Visit project
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell border-t hairline">
        <div className="grid gap-10 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--accent-fill)]">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[color:var(--text-strong)]">
              Let&apos;s build something useful.
            </h2>
            <div className="mt-6 space-y-2 text-[color:var(--muted-strong)]">
              <p>{content.contact.email}</p>
              <p>{content.contact.phone}</p>
              <p>{content.contact.location}</p>
            </div>
            <a
              href={`mailto:${content.contact.email}`}
              className="mt-6 inline-flex rounded-full bg-[color:var(--text-strong)] px-6 py-3 text-sm font-semibold text-[color:var(--page-bg)]"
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
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border hairline bg-[color:var(--surface-faint)] font-mono text-sm text-[color:var(--text-strong)] transition hover:border-[color:var(--accent-soft)] hover:text-[color:var(--accent-fill)]"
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
