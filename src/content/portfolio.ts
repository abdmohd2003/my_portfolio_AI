
export type SkillGroup = {
  title: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
};


export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind", "Redux Toolkit"],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Bun",
      "REST APIs",
      "Authentication",
      "Role-Based Access Control",
      "API architecture",
      "Socket.IO",
      "BullMQ",
      "Zod validation",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "Prisma", "Mongoose", "Redis"],
  },
  {
    title: "AI",
    items: [
      "AI Chatbot Integration",
      "Google Gemini",
      "Gemini API",
      "LLM APIs",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Application Development",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Docker", "VS Code"],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    company: "Upcode Software Labs",
    role: "Full Stack Developer Intern",
    location: "Kannur, Kerala, India",
    period: "Oct 2025 — Jul 2026",
    description:
      "Contributed to production-ready MERN applications for customer relationship management and e-commerce solutions, working across frontend, backend, database, and AI-powered features.",
    achievements: [
      "Contributed to the development of production-ready MERN applications for CRM and e-commerce use cases.",
      "Led development of a collaborative CRM platform by coordinating team tasks and implementing Lead, Deal, Company, Task, Order, and Payment Management modules.",
      "Integrated an AI-powered chatbot into the CRM platform to provide intelligent assistance within the application.",
      "Developed a full-stack e-commerce application with secure authentication, product management, order processing, payment workflows, and responsive user interfaces.",
      "Built scalable REST APIs and integrated MongoDB databases using Node.js and Express.js.",
      "Developed reusable and responsive frontend components using React.js and Tailwind CSS.",
      "Improved application performance and maintainability through clean architecture, modular development practices, and efficient database design.",
      "Collaborated with the development team using Git, GitHub, code reviews, and asynchronous workflows.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "REST APIs",
      "Git",
      "GitHub",
      "AI Chatbot Integration",
    ],
  },
];
