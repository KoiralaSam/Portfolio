"use client";

import { useMemo, useState, useTransition } from "react";

import type {
  ContactContent,
  EditableSection,
  ExperienceItem,
  HeroContent,
  PortfolioContent,
  ProjectItem,
  SkillGroup
} from "@/lib/types";

type DashboardClientProps = {
  initialContent: PortfolioContent;
};

const tabs: { id: EditableSection; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

function cloneContent<T>(value: T): T {
  return structuredClone(value);
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-mist/70">{label}</span>
      {children}
    </label>
  );
}

function textInputClassName() {
  return "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent/50";
}

export function DashboardClient({ initialContent }: DashboardClientProps) {
  const [content, setContent] = useState<PortfolioContent>(initialContent);
  const [activeTab, setActiveTab] = useState<EditableSection>("hero");
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );
  const [isSaving, startSaving] = useTransition();
  const [isUploading, startUploading] = useTransition();

  const preview = useMemo(() => content[activeTab], [activeTab, content]);

  const setHero = (value: HeroContent) => setContent((current) => ({ ...current, hero: value }));
  const setContact = (value: ContactContent) =>
    setContent((current) => ({ ...current, contact: value }));

  async function saveCurrentSection() {
    setToast(null);
    const section = activeTab;

    startSaving(async () => {
      const response = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section,
          data: content[section]
        })
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        setToast({
          type: "error",
          message: payload.error ?? "Unable to save changes."
        });
        return;
      }

      setToast({ type: "success", message: "Changes saved successfully." });
    });
  }

  function handlePhotoUpload(file: File | null) {
    if (!file) {
      return;
    }

    setToast(null);
    startUploading(async () => {
      const formData = new FormData();
      formData.append("photo", file);

      const response = await fetch("/api/admin/upload-photo", {
        method: "POST",
        body: formData
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        setToast({
          type: "error",
          message: payload.error ?? "Unable to upload photo."
        });
        return;
      }

      setContent((current) => ({
        ...current,
        meta: {
          ...current.meta,
          ogImage: payload.image
        },
        hero: {
          ...current.hero,
          image: payload.image
        }
      }));
      setToast({ type: "success", message: "Photo uploaded successfully." });
    });
  }

  function handleResumeUpload(file: File | null) {
    if (!file) {
      return;
    }

    setToast(null);
    startUploading(async () => {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch("/api/admin/upload-resume", {
        method: "POST",
        body: formData
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        setToast({
          type: "error",
          message: payload.error ?? "Unable to upload resume."
        });
        return;
      }

      setContent((current) => ({
        ...current,
        hero: {
          ...current.hero,
          resumeFile: payload.file
        }
      }));
      setToast({ type: "success", message: "Resume uploaded successfully." });
    });
  }

  return (
    <main className="min-h-screen px-6 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Portfolio CMS</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Dashboard</h1>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button
              type="submit"
              className="rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white"
            >
              Logout
            </button>
          </form>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-accent text-slate"
                  : "border border-white/12 bg-white/5 text-mist/72"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <section className="panel p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">{tabs.find((tab) => tab.id === activeTab)?.label}</h2>
                <p className="mt-1 text-sm text-mist/60">Edit content and save it back to <code>/lib/content.ts</code>.</p>
              </div>
              <button
                type="button"
                onClick={saveCurrentSection}
                disabled={isSaving || isUploading}
                className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>

            <div className="space-y-6">
              {activeTab === "hero" ? (
                <>
                  <Field label="Name">
                    <input
                      value={content.hero.name}
                      onChange={(event) =>
                        setHero({ ...content.hero, name: event.target.value })
                      }
                      className={textInputClassName()}
                    />
                  </Field>
                  <Field label="Headline">
                    <input
                      value={content.hero.headline}
                      onChange={(event) =>
                        setHero({ ...content.hero, headline: event.target.value })
                      }
                      className={textInputClassName()}
                    />
                  </Field>
                  <Field label="Subheadline">
                    <textarea
                      value={content.hero.subheadline}
                      onChange={(event) =>
                        setHero({ ...content.hero, subheadline: event.target.value })
                      }
                      rows={4}
                      className={textInputClassName()}
                    />
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Primary CTA Label">
                      <input
                        value={content.hero.ctaPrimaryLabel}
                        onChange={(event) =>
                          setHero({ ...content.hero, ctaPrimaryLabel: event.target.value })
                        }
                        className={textInputClassName()}
                      />
                    </Field>
                    <Field label="Secondary CTA Label">
                      <input
                        value={content.hero.ctaSecondaryLabel}
                        onChange={(event) =>
                          setHero({ ...content.hero, ctaSecondaryLabel: event.target.value })
                        }
                        className={textInputClassName()}
                      />
                    </Field>
                  </div>
                  <Field label="Resume Button Label">
                    <input
                      value={content.hero.resumeLabel}
                      onChange={(event) =>
                        setHero({ ...content.hero, resumeLabel: event.target.value })
                      }
                      className={textInputClassName()}
                    />
                  </Field>
                  <Field label="Photo Upload">
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={(event) => handlePhotoUpload(event.target.files?.[0] ?? null)}
                      className={textInputClassName()}
                    />
                  </Field>
                  <p className="text-xs text-mist/55">{isUploading ? "Uploading photo..." : `Current image: ${content.hero.image}`}</p>
                  <Field label="Resume Upload">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(event) => handleResumeUpload(event.target.files?.[0] ?? null)}
                      className={textInputClassName()}
                    />
                  </Field>
                  <p className="text-xs text-mist/55">
                    {isUploading ? "Uploading asset..." : `Current resume: ${content.hero.resumeFile}`}
                  </p>
                </>
              ) : null}

              {activeTab === "about" ? (
                <Field label="Bio / Summary">
                  <textarea
                    value={content.about}
                    onChange={(event) =>
                      setContent((current) => ({ ...current, about: event.target.value }))
                    }
                    rows={10}
                    className={textInputClassName()}
                  />
                </Field>
              ) : null}

              {activeTab === "experience" ? (
                <>
                  {content.experience.map((item, index) => (
                    <div key={`${item.company}-${index}`} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <h3 className="text-lg font-semibold text-white">Entry {index + 1}</h3>
                        <button
                          type="button"
                          onClick={() =>
                            setContent((current) => ({
                              ...current,
                              experience: current.experience.filter((_, itemIndex) => itemIndex !== index)
                            }))
                          }
                          className="text-sm text-red-200"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {(["company", "role", "location", "startDate", "endDate"] as const).map((field) => (
                          <Field key={field} label={field}>
                            <input
                              value={item[field]}
                              onChange={(event) => {
                                const next = cloneContent(content.experience);
                                next[index][field] = event.target.value;
                                setContent((current) => ({ ...current, experience: next }));
                              }}
                              className={textInputClassName()}
                            />
                          </Field>
                        ))}
                      </div>
                      <div className="mt-4 space-y-3">
                        <p className="text-sm text-mist/70">Bullet Points</p>
                        {item.bullets.map((bullet, bulletIndex) => (
                          <div key={`${bulletIndex}-${bullet}`} className="flex gap-3">
                            <input
                              value={bullet}
                              onChange={(event) => {
                                const next = cloneContent(content.experience);
                                next[index].bullets[bulletIndex] = event.target.value;
                                setContent((current) => ({ ...current, experience: next }));
                              }}
                              className={textInputClassName()}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = cloneContent(content.experience);
                                next[index].bullets.splice(bulletIndex, 1);
                                setContent((current) => ({ ...current, experience: next }));
                              }}
                              className="rounded-2xl border border-white/10 px-4 text-sm text-white"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const next = cloneContent(content.experience);
                            next[index].bullets.push("New bullet point");
                            setContent((current) => ({ ...current, experience: next }));
                          }}
                          className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                        >
                          Add Bullet
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setContent((current) => ({
                        ...current,
                        experience: [
                          ...current.experience,
                          {
                            company: "New Company",
                            role: "New Role",
                            location: "Location",
                            startDate: "Start",
                            endDate: "End",
                            bullets: ["New bullet point"]
                          } satisfies ExperienceItem
                        ]
                      }))
                    }
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                  >
                    Add Experience
                  </button>
                </>
              ) : null}

              {activeTab === "skills" ? (
                <>
                  {content.skills.map((group, index) => (
                    <div key={`${group.category}-${index}`} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <Field label="Category">
                          <input
                            value={group.category}
                            onChange={(event) => {
                              const next = cloneContent(content.skills);
                              next[index].category = event.target.value;
                              setContent((current) => ({ ...current, skills: next }));
                            }}
                            className={textInputClassName()}
                          />
                        </Field>
                        <button
                          type="button"
                          onClick={() =>
                            setContent((current) => ({
                              ...current,
                              skills: current.skills.filter((_, itemIndex) => itemIndex !== index)
                            }))
                          }
                          className="text-sm text-red-200"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="space-y-3">
                        {group.items.map((item, itemIndex) => (
                          <div key={`${item}-${itemIndex}`} className="flex gap-3">
                            <input
                              value={item}
                              onChange={(event) => {
                                const next = cloneContent(content.skills);
                                next[index].items[itemIndex] = event.target.value;
                                setContent((current) => ({ ...current, skills: next }));
                              }}
                              className={textInputClassName()}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = cloneContent(content.skills);
                                next[index].items.splice(itemIndex, 1);
                                setContent((current) => ({ ...current, skills: next }));
                              }}
                              className="rounded-2xl border border-white/10 px-4 text-sm text-white"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const next = cloneContent(content.skills);
                            next[index].items.push("New skill");
                            setContent((current) => ({ ...current, skills: next }));
                          }}
                          className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                        >
                          Add Skill
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setContent((current) => ({
                        ...current,
                        skills: [
                          ...current.skills,
                          { category: "New Category", items: ["New skill"] } satisfies SkillGroup
                        ]
                      }))
                    }
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                  >
                    Add Group
                  </button>
                </>
              ) : null}

              {activeTab === "projects" ? (
                <>
                  {content.projects.map((project, index) => (
                    <div key={`${project.title}-${index}`} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <h3 className="text-lg font-semibold text-white">Project {index + 1}</h3>
                        <button
                          type="button"
                          onClick={() =>
                            setContent((current) => ({
                              ...current,
                              projects: current.projects.filter((_, itemIndex) => itemIndex !== index)
                            }))
                          }
                          className="text-sm text-red-200"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {(["title", "year", "url"] as const).map((field) => (
                          <Field key={field} label={field}>
                            <input
                              value={project[field]}
                              onChange={(event) => {
                                const next = cloneContent(content.projects);
                                next[index][field] = event.target.value;
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              className={textInputClassName()}
                            />
                          </Field>
                        ))}
                        <div className="sm:col-span-2">
                          <Field label="Description">
                            <textarea
                              value={project.description}
                              onChange={(event) => {
                                const next = cloneContent(content.projects);
                                next[index].description = event.target.value;
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              rows={4}
                              className={textInputClassName()}
                            />
                          </Field>
                        </div>
                      </div>
                      <div className="mt-4 space-y-3">
                        <p className="text-sm text-mist/70">Tech Stack</p>
                        {project.stack.map((item, itemIndex) => (
                          <div key={`${item}-${itemIndex}`} className="flex gap-3">
                            <input
                              value={item}
                              onChange={(event) => {
                                const next = cloneContent(content.projects);
                                next[index].stack[itemIndex] = event.target.value;
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              className={textInputClassName()}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = cloneContent(content.projects);
                                next[index].stack.splice(itemIndex, 1);
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              className="rounded-2xl border border-white/10 px-4 text-sm text-white"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const next = cloneContent(content.projects);
                            next[index].stack.push("New technology");
                            setContent((current) => ({ ...current, projects: next }));
                          }}
                          className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                        >
                          Add Stack Item
                        </button>
                      </div>
                      <div className="mt-4 space-y-3">
                        <p className="text-sm text-mist/70">Highlights</p>
                        {project.highlights.map((item, itemIndex) => (
                          <div key={`${item}-${itemIndex}`} className="flex gap-3">
                            <input
                              value={item}
                              onChange={(event) => {
                                const next = cloneContent(content.projects);
                                next[index].highlights[itemIndex] = event.target.value;
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              className={textInputClassName()}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = cloneContent(content.projects);
                                next[index].highlights.splice(itemIndex, 1);
                                setContent((current) => ({ ...current, projects: next }));
                              }}
                              className="rounded-2xl border border-white/10 px-4 text-sm text-white"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const next = cloneContent(content.projects);
                            next[index].highlights.push("New project highlight");
                            setContent((current) => ({ ...current, projects: next }));
                          }}
                          className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                        >
                          Add Highlight
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setContent((current) => ({
                        ...current,
                        projects: [
                          ...current.projects,
                          {
                            title: "New Project",
                            year: "2026",
                            description: "Project description",
                            stack: ["Next.js"],
                            url: "https://example.com",
                            highlights: ["New project highlight"]
                          } satisfies ProjectItem
                        ]
                      }))
                    }
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white"
                  >
                    Add Project
                  </button>
                </>
              ) : null}

              {activeTab === "contact" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {(Object.keys(content.contact) as (keyof ContactContent)[]).map((field) => (
                    <Field key={field} label={field}>
                      <input
                        value={content.contact[field]}
                        onChange={(event) =>
                          setContact({
                            ...content.contact,
                            [field]: event.target.value
                          })
                        }
                        className={textInputClassName()}
                      />
                    </Field>
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          <aside className="panel p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Live Preview</p>
            <div className="mt-6 rounded-3xl border border-white/10 bg-slate/70 p-5">
              {activeTab === "hero" ? (
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">{content.contact.location}</p>
                  <h3 className="text-3xl font-semibold text-white">{(preview as HeroContent).name}</h3>
                  <p className="text-lg text-mist/80">{(preview as HeroContent).headline}</p>
                  <p className="text-sm leading-7 text-mist/65">{(preview as HeroContent).subheadline}</p>
                  <p className="text-sm text-accent">{(preview as HeroContent).resumeLabel}</p>
                </div>
              ) : null}
              {activeTab === "about" ? (
                <p className="text-sm leading-7 text-mist/72">{preview as string}</p>
              ) : null}
              {activeTab === "experience" ? (
                <div className="space-y-4">
                  {(preview as ExperienceItem[]).map((item) => (
                    <div key={`${item.company}-${item.role}`} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                      <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                      <p className="text-sm text-mist/70">{item.company}</p>
                      <ul className="mt-3 space-y-2 text-sm text-mist/60">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
              {activeTab === "skills" ? (
                <div className="space-y-4">
                  {(preview as SkillGroup[]).map((group) => (
                    <div key={group.category}>
                      <h3 className="text-lg font-semibold text-white">{group.category}</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs text-accent">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
              {activeTab === "projects" ? (
                <div className="space-y-4">
                  {(preview as ProjectItem[]).map((project) => (
                    <div key={project.title} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{project.year}</span>
                      </div>
                      <p className="mt-2 text-sm text-mist/65">{project.description}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              {activeTab === "contact" ? (
                <div className="space-y-2 text-sm text-mist/72">
                  {Object.entries(preview as ContactContent).map(([key, value]) => (
                    <p key={key}>
                      <span className="text-white">{key}:</span> {value}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
            {toast ? (
              <div
                className={`mt-6 rounded-2xl px-4 py-3 text-sm ${
                  toast.type === "success"
                    ? "border border-accent/30 bg-accent/10 text-accent"
                    : "border border-red-500/30 bg-red-500/10 text-red-200"
                }`}
              >
                {toast.message}
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </main>
  );
}
