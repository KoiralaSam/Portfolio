export type HeroContent = {
  name: string;
  headline: string;
  subheadline: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  resumeLabel: string;
  resumeFile: string;
  image: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type SkillPresentation = {
  title: string;
  color?: string;
  path?: string;
};

export type ProjectItem = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  url: string;
  highlights: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string[];
};

export type ContactContent = {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  facebook: string;
  instagram: string;
  discord: string;
};

export type PortfolioContent = {
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
  hero: HeroContent;
  about: string;
  experience: ExperienceItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  education: EducationItem[];
  contact: ContactContent;
};

export type EditableSection =
  | "hero"
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "contact";
