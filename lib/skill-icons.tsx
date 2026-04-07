import {
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siGo,
  siJavascript,
  siKubernetes,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siTypescript
} from "simple-icons";

import type { SkillPresentation } from "@/lib/types";

const iconMap: Record<string, SkillPresentation> = {
  Java: { title: "OpenJDK", color: `#FFFFFF`, path: siOpenjdk.path },
  JavaScript: { title: "JavaScript", color: `#F7DF1E`, path: siJavascript.path },
  Python: { title: "Python", color: `#3776AB`, path: siPython.path },
  Golang: { title: "Go", color: `#00ADD8`, path: siGo.path },
  SQL: { title: "SQL" },
  "Node.js": { title: "Node.js", color: `#5FA04E`, path: siNodedotjs.path },
  "Express.js": { title: "Express", color: `#FFFFFF`, path: siExpress.path },
  React: { title: "React", color: `#61DAFB`, path: siReact.path },
  "React Native": { title: "React Native", color: `#61DAFB`, path: siReact.path },
  "Next.js": { title: "Next.js", color: `#FFFFFF`, path: siNextdotjs.path },
  MongoDB: { title: "MongoDB", color: `#47A248`, path: siMongodb.path },
  PostgreSQL: { title: "PostgreSQL", color: `#4169E1`, path: siPostgresql.path },
  "Firebase Firestore": { title: "Firebase", color: `#FFCA28`, path: siFirebase.path },
  Git: { title: "Git", color: `#F05032`, path: siGit.path },
  GitHub: { title: "GitHub", color: `#FFFFFF`, path: siGithub.path },
  Heroku: { title: "Heroku" },
  "Firebase Cloud": { title: "Firebase", color: `#FFCA28`, path: siFirebase.path },
  "RESTful Web Services": { title: "REST" },
  Kubernetes: { title: "Kubernetes", color: `#326CE5`, path: siKubernetes.path },
  Docker: { title: "Docker", color: `#2496ED`, path: siDocker.path },
  "Full-Stack Development": { title: "Full-Stack" },
  "API Design and Optimization": { title: "API Design" },
  "Problem Solving": { title: "Problem Solving" },
  "Technical Mentoring": { title: "Mentoring" }
};

export function getSkillPresentation(skill: string) {
  return iconMap[skill] ?? { title: skill };
}
