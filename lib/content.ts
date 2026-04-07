import type { PortfolioContent } from "@/lib/types";

export const portfolioContent: PortfolioContent = /*__CONTENT_START__*/ {
  meta: {
    title: "Samarpan Koirala | Full-Stack Developer",
    description:
      "Portfolio for Samarpan Koirala, a full-stack developer and computer science student building dependable web platforms, APIs, and modern product experiences.",
    ogImage: "/photo.jpg",
  },
  hero: {
    name: "Samarpan Koirala",
    headline: "Full-Stack Developer and Computer Science Student",
    subheadline:
      "I build modern web products with strong backend foundations, practical API design, and a focus on reliable user experiences.",
    ctaPrimaryLabel: "View Work",
    ctaSecondaryLabel: "Contact Me",
    resumeLabel: "Resume",
    resumeFile: "/resume.pdf",
    image: "/photo.jpg",
  },
  about:
    "I am a full-stack developer based in Monroe, Louisiana, currently pursuing a B.S. in Computer Science at the University of Louisiana at Monroe. My work combines backend systems, responsive frontends, and production-minded engineering across JavaScript, TypeScript, Go, Python, SQL, React, Next.js, and Node.js. I enjoy building products that solve real problems, from scheduling systems and data-heavy platforms to user-facing apps that are clear, fast, and dependable.",
  experience: [
    {
      company: "University of Louisiana at Monroe",
      role: "Supplemental Instruction Leader",
      location: "Monroe, LA",
      startDate: "Aug 2024",
      endDate: "Dec 2024",
      bullets: [
        "Developed comprehensive lesson plans and teaching materials to reinforce course concepts for 30+ students.",
        "Collaborated with faculty to track attendance and generated reports on student engagement and performance.",
        "Mentored students in critical thinking and problem-solving strategies, improving average grades by 10%.",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript", "Python", "Golang", "SQL"],
    },
    {
      category: "Frameworks and Libraries",
      items: ["Node.js", "Express.js", "React", "React Native", "Next.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "PostgreSQL", "Firebase Firestore"],
    },
    {
      category: "Tools and Technologies",
      items: [
        "Git",
        "GitHub",
        "Heroku",
        "Firebase Cloud",
        "RESTful Web Services",
        "Kubernetes",
        "Docker",
      ],
    },
    {
      category: "Core Competencies",
      items: [
        "Full-Stack Development",
        "API Design and Optimization",
        "Problem Solving",
        "Technical Mentoring",
      ],
    },
  ],
  projects: [
    {
      title: "ZorbaHealth",
      year: "2026",
      description:
        "A full-stack smart scheduling platform with a TypeScript frontend and Go backend designed for intelligent appointment management.",
      stack: [
        "Golang",
        "gRPC",
        "RabbitMQ",
        "Kubernetes",
        "Docker",
        "Tilt",
        "PostgreSQL",
        "TypeScript",
      ],
      url: "https://github.com/KoiralaSam/ZorbaHealth",
      highlights: [
        "Architected a full-stack smart scheduling platform with a TypeScript frontend and Go backend.",
        "Implemented PostgreSQL scheduling logic and query optimization for efficient time-slot management.",
        "Built distributed job scheduling with Go microservices for reliable notification delivery.",
        "Developed RESTful APIs with type-safe interfaces for consistent frontend-backend communication.",
      ],
    },
    {
      title: "Remindly",
      year: "2025",
      description:
        "A deployed full-stack web application focused on scalable backend APIs, data-intensive operations, and production uptime.",
      stack: [
        "TypeScript",
        "Golang",
        "PostgreSQL",
        "SendGrid",
        "React",
        "goCron",
        "Express.js",
        "MongoDB",
      ],
      url: "https://remindly.samarpankoirala.tech",
      highlights: [
        "Architected and deployed a full-stack web application from end to end.",
        "Developed scalable Express.js backend APIs and reduced response time by 35%.",
        "Managed 500+ records with efficient MongoDB storage and complex queries.",
        "Deployed the production app with a CI/CD pipeline and 99% uptime.",
      ],
    },
    {
      title: "BookShare",
      year: "2024",
      description:
        "A book discovery platform built for the ULM Hawakathon 2024 with search, filtering, and recommendation features.",
      stack: ["React", "Express.js", "MongoDB", "Node.js"],
      url: "https://github.com/KoiralaSam/BookShare",
      highlights: [
        "Architected and deployed a full-stack web application for book discovery.",
        "Engineered a React frontend with search algorithms, filtering, and recommendations.",
        "Developed optimized RESTful APIs for data-intensive operations.",
        "Deployed the production application on Heroku for reliable uptime.",
      ],
    },
  ],
  education: [
    {
      school: "University of Louisiana at Monroe",
      degree: "Bachelor of Science in Computer Science, GPA: 3.963/4.0",
      location: "Monroe, LA",
      startDate: "Aug 2023",
      endDate: "May 2027",
      details: [
        "Relevant coursework: Object-Oriented Programming, Data Structures and Algorithms, Database Management Systems.",
      ],
    },
  ],
  contact: {
    email: "samarpankoirala@gmail.com",
    phone: "318-512-5670",
    location: "Monroe, LA",
    linkedin: "https://linkedin.com/in/samarpankoirala",
    github: "https://github.com/KoiralaSam",
    facebook: "https://www.facebook.com/samarpankoirala845386",
    instagram: "https://www.instagram.com/samar.d____17/",
    discord: "https://discord.com/users/762929929473359892",
  },
}; /*__CONTENT_END__*/

export default portfolioContent;
