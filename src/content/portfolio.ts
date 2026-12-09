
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

export type ProjectItem = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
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

export const projectItems: ProjectItem[] = [
  {
    slug: "incident-management-platform",
    title: "Incident Management Platform",
    shortDescription:
      "Full-stack incident management platform with RBAC, real-time updates, audit timeline, and background job processing. (Oct 2025 – Jul 2026)",
    description:
      "A full-stack engineering project (Oct 2025 – Current) built to help teams track, investigate, assign, and resolve incidents through a centralized workflow. Engineering focus: backend API design, authentication and authorization, real-time event-driven systems, database modeling, asynchronous processing, and production deployment.",
    problem:
      "Teams handling incidents often lack a single place to track severity, ownership, status changes, and resolution history, which makes investigation and accountability harder.",
    solution:
      "Built a centralized incident management platform with structured incident lifecycles, JWT authentication with role-based permissions, real-time synchronization through Socket.IO, an audit timeline, and Redis and BullMQ background jobs for notifications and emails, with Docker-based deployment for the application and its supporting services.",
    features: [
      "Incident Lifecycle Management: structured severity levels, status transitions, assignment, comments, and resolution workflows",
      "Role-Based Access Control: JWT authentication with Admin, Responder, and Viewer roles",
      "Real-Time Updates: Socket.IO synchronizes incident changes across connected clients without manual refresh",
      "Audit Timeline: records incident events, status changes, assignments, and comments as an activity history",
      "Background Processing: Redis and BullMQ for asynchronous notification and email jobs with retry and failure handling",
      "Dashboard & Search: incident statistics, filtering, sorting, pagination, and operational visibility",
      "API Validation & Security: Zod validation, centralized error handling, rate limiting, and HTTP security headers",
      "Containerization: Docker-based deployment for the application and its supporting services",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Bun",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Docker",
    ],
    githubUrl: "https://github.com/abdmohd2003/INCIDENT_app",
    liveUrl: "#",
    featured: true,
  },
  {
    slug: "crm-platform",
    title: "Collaborative CRM Platform",
    shortDescription: "Full-stack CRM platform with business workflow management and AI-powered chatbot integration.",
    description:
      "A collaborative customer relationship management platform developed to manage leads, deals, companies, tasks, orders, and payments while providing an AI-powered chatbot experience.",
    problem:
      "Customer relationship workflows can become difficult to manage when leads, companies, deals, tasks, orders, and payments are spread across disconnected systems.",
    solution:
      "Developed a centralized CRM platform that brings important customer and business workflows into a unified application, with an AI-powered chatbot integrated into the user experience.",
    features: [
      "Lead Management",
      "Deal Management",
      "Company Management",
      "Task Management",
      "Order Management",
      "Payment Management",
      "AI-powered chatbot",
      "REST API integration",
      "Responsive dashboard interface",
      "Modular application architecture",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "AI", "Gemini", "RAG"],
    githubUrl: "https://github.com/abdmohd2003/CRM_fullstack",
    liveUrl: "#",
    featured: true,
  },
  {
    slug: "swiftpay-full-stack-app",
    title: "SwiftPay Full Stack App",
    shortDescription:
      "Full-stack payment application with JWT authentication, MongoDB transactions, and REST APIs.",
    description:
      "A full-stack payment application built to demonstrate secure authentication, transaction handling, REST API development, database integration, and responsive frontend development.",
    problem:
      "Payment applications require secure authentication, reliable transaction handling, validation, and consistent communication between frontend and backend systems.",
    solution:
      "Built a full-stack payment application using React, Node.js, Express.js, MongoDB, JWT authentication, and REST APIs, with transaction handling and responsive UI flows.",
    features: [
      "JWT authentication",
      "MongoDB transactions",
      "User search",
      "Debounced search",
      "Backend validation",
      "Responsive interface",
      "Secure authentication flow",
    ],
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "REST APIs"],
    githubUrl: "https://github.com/abdmohd2003/Swiftpay-paymentApp",
    liveUrl: "#",
    featured: true,
  },
  {
    slug: "ecommerce-application",
    title: "E-commerce Application",
    shortDescription: "Scalable storefront and product management workflow.",
    description:
      "A storefront concept focused on product discovery, catalog structure, user flow, and clean e-commerce UX.",
    problem:
      "Online stores need a strong product and cart experience that feels reliable, scalable, and easy to expand with new features.",
    solution:
      "A commerce-focused application with product organization, category views, and a modern customer-facing layout built for future expansion.",
    features: [
      "Product catalog views",
      "User authentication",
      "Cart and checkout flow",
      "Responsive storefront",
      "Admin-friendly structure",
    ],
    tags: ["Next.js", "MongoDB", "Tailwind", "Auth"],
    githubUrl: "https://github.com/abdmohd2003/main_Ecommerce",
    liveUrl: "#",
    featured: false,
  },
  {
    slug: "taskmaster",
    title: "TaskMaster – Full-Stack Todo Application",
    shortDescription: "Full-stack task management application with CRUD operations, REST APIs, and MongoDB.",
    description:
      "A full-stack task management application designed to demonstrate CRUD operations, REST API development, MongoDB integration, state management, and responsive frontend development.",
    problem:
      "Task management applications need simple and reliable workflows for creating, updating, organizing, and completing tasks.",
    solution:
      "Built a full-stack todo application with a React frontend, Node.js and Express.js backend, MongoDB database, REST APIs, and responsive state-driven UI updates.",
    features: [
      "Create tasks",
      "Read tasks",
      "Update tasks",
      "Delete tasks",
      "REST API integration",
      "MongoDB persistence",
      "State management",
      "Responsive UI",
    ],
    tags: ["React", "Node.js", "MongoDB", "API"],
    githubUrl: "https://github.com/abdmohd2003/todo",
    liveUrl: "#",
    featured: false,
  },
  {
    slug: "synapse-ai-workspace",
    title: "Synapse AI Workspace",
    shortDescription: "Production-grade AI workspace inspired by ChatGPT, Cursor, and Notion, built as a monorepo.",
    description:
      "A production-grade AI workspace inspired by ChatGPT, Cursor, and Notion. The project is built in public from the ground up with production-quality engineering practices, a monorepo architecture, and incremental development.",
    problem:
      "Building an AI workspace requires coordinating a modern frontend, a backend API, shared packages, and production-grade tooling in a maintainable way.",
    solution:
      "Set up a monorepo using Bun, TypeScript, Next.js, and Express.js, with Docker, Husky, ESLint, and Prettier to support scalable, production-quality development.",
    features: [
      "Monorepo architecture",
      "Next.js frontend",
      "Express.js backend",
      "Bun and TypeScript tooling",
      "Docker-based development",
      "Linting and formatting with ESLint and Prettier",
      "Git hooks with Husky",
    ],
    tags: ["Bun", "TypeScript", "Next.js", "Express.js", "Monorepo", "Docker", "Husky", "ESLint", "Prettier"],
    githubUrl: "https://github.com/abdmohd2003/synapse_AI",
    liveUrl: "#",
    featured: true,
  },
  {
    slug: "folio-collaborative-documents",
    title: "Folio Collaborative Documents",
    shortDescription: "Collaborative rich-text document app with sharing, PostgreSQL persistence, and a Vercel deployment.",
    description:
      "A small collaborative document application. Users can create and rename documents, write with rich text, import text files, and invite another demo user to edit. Backend access rules are enforced relative to the selected identity.",
    problem:
      "Teams need a simple way to create, edit, and share documents with clear ownership and access control.",
    solution:
      "Built a React and Vite frontend with a Tiptap rich-text editor, an Express 5 and TypeScript backend, PostgreSQL persistence, and a Vercel deployment with a hosted Neon database.",
    features: [
      "Create and rename documents",
      "Rich-text editing with Tiptap",
      "Import text files",
      "Share documents with other users",
      "Owner and collaborator access rules",
      "PostgreSQL persistence",
      "Vercel deployment with Neon",
    ],
    tags: ["React", "TypeScript", "Vite", "Tiptap", "Node.js", "Express.js", "PostgreSQL", "Neon", "Vercel"],
    githubUrl: "https://github.com/abdmohd2003/docs-ajaia",
    liveUrl: "#",
    featured: true,
  },
  {
    slug: "admin-dashboard-mui",
    title: "Admin Dashboard (MUI)",
    shortDescription: "Admin dashboard for products and categories using the Platzi Fake Store API.",
    description:
      "An admin dashboard UI for managing products and categories, built with React, Vite, Material UI, React Router, and Axios against the Platzi Fake Store API.",
    problem:
      "Admin users need a clear interface to manage product and category data with guarded routes and a consistent component library.",
    solution:
      "Built a React and Vite admin dashboard with Material UI components, React Router for navigation and guarded routes, and Axios for API communication.",
    features: [
      "Product management",
      "Category management",
      "Guarded routes",
      "Material UI components",
      "Axios HTTP client",
      "Vite build tooling",
    ],
    tags: ["React", "Vite", "Material UI", "React Router", "Axios", "ESLint"],
    githubUrl: "https://github.com/abdmohd2003/admin-app-material-ui",
    liveUrl: "#",
    featured: false,
  },
  {
    slug: "istore-ecommerce",
    title: "iStore E-Commerce Platform",
    shortDescription: "Premium Apple-focused e-commerce platform with authentication, cart, and admin product management.",
    description:
      "A sleek, modern e-commerce platform designed for Apple enthusiasts. It features a premium dark glassmorphic design, secure authentication, a shopping cart, admin product management, and dynamic image uploads.",
    problem:
      "An online store needs secure authentication, product management, cart functionality, and a responsive, premium user experience.",
    solution:
      "Built a full-stack e-commerce application with a Node.js and Express.js backend, MongoDB persistence, Handlebars views, bcrypt authentication, sessions, and Bootstrap-based responsive styling.",
    features: [
      "Premium dark glassmorphic UI",
      "User signup and login with bcrypt",
      "Shopping cart",
      "Admin product CRUD",
      "Dynamic image uploads",
      "Responsive layout",
    ],
    tags: ["Node.js", "Express.js", "MongoDB", "Handlebars", "Bootstrap", "bcrypt", "Express Session"],
    githubUrl: "https://github.com/abdmohd2003/Istore-E-Commerce",
    liveUrl: "#",
    featured: false,
  },
  {
    slug: "role-based-products-api",
    title: "Role-Based Products API",
    shortDescription: "Express REST API with JWT authentication and role-based authorization for products.",
    description:
      "An Express REST API with user signup and login, JWT authentication, and role-based authorization. Product reads are public, while create, update, and delete require an admin token.",
    problem:
      "APIs need secure authentication and clear authorization rules so public reads remain open while sensitive operations stay protected.",
    solution:
      "Built an Express 4 API with PostgreSQL, JWT tokens, bcrypt password hashing, role-based authorization, CORS, and structured logging with Pino.",
    features: [
      "User signup and login",
      "JWT authentication",
      "Role-based authorization",
      "Public product reads",
      "Admin-only product writes",
      "PostgreSQL persistence",
      "Structured logging",
    ],
    tags: ["Node.js", "Express.js", "PostgreSQL", "JWT", "bcrypt", "Pino", "CORS"],
    githubUrl: "https://github.com/abdmohd2003/role_based",
    liveUrl: "#",
    featured: false,
  },
];