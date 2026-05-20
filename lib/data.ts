export type SkillCategory =
  | "language"
  | "framework"
  | "database"
  | "cloud"
  | "optimization";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  // Languages
  { name: "Python", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "TypeScript", category: "language" },
  { name: "C++", category: "language" },

  // Frameworks
  { name: "Django", category: "framework" },
  { name: "DRF", category: "framework" },
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "Node.js", category: "framework" },
  { name: "Express", category: "framework" },
  { name: "FastAPI", category: "framework" },
  { name: "Flask", category: "framework" },

  // Databases
  { name: "MySQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Firebase", category: "database" },
  { name: "Redis", category: "database" },

  // Cloud / DevOps
  { name: "AWS EC2", category: "cloud" },
  { name: "AWS S3", category: "cloud" },
  { name: "AWS ECR", category: "cloud" },
  {name: "AWS ECS", category: "cloud" },
  {name: "AWS Rekognition", category: "cloud" },
  { name: "AWS ALB", category: "cloud" },
  {name: "AWS NLB", category: "cloud" },

  { name: "Cloudflare R2", category: "cloud" },
  { name: "Docker", category: "cloud" },
  { name: "GitHub Actions", category: "cloud" },
  { name: "Nginx", category: "cloud" },


  // Optimization
  { name: "React Perf", category: "optimization" },
  { name: "API Caching", category: "optimization" },
  { name: "DB Indexing", category: "optimization" },
  { name: "Bundle Opt.", category: "optimization" },
];

export const categoryMeta: Record<
  SkillCategory,
  { label: string; color: string; hex: string }
> = {
  language: { label: "Languages", color: "indigo", hex: "#6366F1" },
  framework: { label: "Frameworks", color: "pink", hex: "#EC4899" },
  database: { label: "Databases", color: "amber", hex: "#F59E0B" },
  cloud: { label: "Cloud & DevOps", color: "mint", hex: "#10B981" },
  optimization: { label: "Optimization", color: "indigo", hex: "#818CF8" },
};

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    id: "snapshare-ft",
    title: "Associate Full Stack Engineer",
    company: "Snapshare AI",
    location: "Bangalore (Remote)",
    start: "Mar 2026",
    end: "Present",
    current: true,
    bullets: [
      "Promoted to full-time Associate Full Stack Engineer after a successful internship tenure",
      "Architecting and deploying production-grade full-stack apps with containerized microservices using Docker and AWS ECR",
      "Designed and implemented CI/CD pipelines with GitHub Actions for automated testing, image builds, and zero-downtime deployments to AWS EC2",
      "Configured AWS Application Load Balancer with auto-scaling groups for high availability and horizontal scalability",
      "Integrated Cloudflare R2 and AWS S3 for cost-optimized object storage and CDN-backed asset delivery",
      "Cut React bundle size ~40% via code splitting, lazy loading and tree shaking; improved LCP and TTI",
      "Refactored backend APIs with Redis caching, DB indexing and pagination — cut average response time by 60%",
      "Implemented secure JWT auth, RBAC, and API rate limiting",
    ],
    stack: [
      "React",
      "Next.js",
      "FastAPI",
      "Python",
      "Docker",
      "AWS",
      "Cloudflare R2",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    id: "snapshare-intern",
    title: "Full Stack Engineer Intern",
    company: "Snapshare AI",
    location: "Bangalore (Remote)",
    start: "Nov 2025",
    end: "Mar 2026",
    bullets: [
      "Built and maintained full-stack web apps using React on the frontend and Flask/FastAPI on the backend",
      "Designed RESTful APIs with proper versioning, validation and documentation",
      "Built responsive, mobile-first UIs with reusable component architecture",
      "Containerized backend services with Docker and contributed to early CI/CD pipeline setup",
      "Integrated cloud storage (AWS S3, Cloudflare R2) for media and asset uploads",
      "Earned a full-time conversion offer based on consistent delivery and ownership",
    ],
    stack: ["React", "Flask", "FastAPI", "Python", "Docker", "AWS"],
  },
  {
    id: "luminar",
    title: "Developer Intern",
    company: "Luminar Technolab",
    location: "Kochi, India",
    start: "Jun 2023",
    end: "Dec 2023",
    bullets: [
      "Developed full-stack applications using Django backend",
      "Built and consumed REST APIs",
      "Designed and optimized MySQL databases with proper indexing and query tuning",
      "Created responsive UIs using Bootstrap",
      "Improved application performance and maintainability",
    ],
    stack: ["Python", "Django", "REST", "MySQL", "JavaScript"],
  },
];

export interface Project {
  id: string;
  title: string;
  blurb: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  gradient: [string, string, string];
}

export const projects: Project[] = [
  {
    id: "prepwise",
    title: "PREPWISE",
    blurb: "AI-Powered Interview Training",
    description:
      "Complete interview-training platform with facial emotion analysis (FER2013), Gemini-powered feedback and answer evaluation, and speech-to-text / text-to-speech for interactive interviews. Dockerised for consistent deployment.",
    stack: ["React", "Node.js", "Express", "Tailwind", "Gemini AI", "Docker"],
    github: "https://github.com/Anugrxh",
    gradient: ["#6366F1", "#EC4899", "#F59E0B"],
  },
  {
    id: "exoplanet",
    title: "EXOPLANET HUNTER AI",
    blurb: "NASA Space Apps Hackathon Winner",
    description:
      "AI system built in 48 hours to classify exoplanets from NASA datasets. ML model engineered on 12 planetary features with 2D orbital visualisation and habitability analysis. Working prototype shipped under extreme time constraints.",
    stack: ["React", "Python", "ML", "NASA Datasets"],
    github: "https://github.com/Anugrxh",
    featured: true,
    gradient: ["#10B981", "#6366F1", "#0EA5E9"],
  },
  {
    id: "chatfree",
    title: "CHATFREE",
    blurb: "Full-Stack AI Chat App",
    description:
      "AI-powered chat application with real-time messaging, Gemini LLM with context retention, JWT auth and session validation, rate limiting, Redis caching and chat-history management.",
    stack: ["React", "Node.js", "Express", "Gemini AI", "Redis"],
    github: "https://github.com/Anugrxh",
    gradient: ["#EC4899", "#F59E0B", "#6366F1"],
  },
  {
    id: "kerala-road",
    title: "KERALA ROAD SURVIVAL",
    blurb: "AI Pothole Detection",
    description:
      "YOLO-based pothole detection with A* pathfinding for safe-route calculation. Flask REST APIs for inference, React real-time visualisation, fully containerised inference service.",
    stack: ["React", "Flask", "YOLO", "A*", "Docker"],
    github: "https://github.com/Anugrxh",
    gradient: ["#F59E0B", "#10B981", "#EC4899"],
  },
];

export interface Achievement {
  title: string;
  detail: string;
  icon: "trophy" | "award" | "sparkles" | "code";
}

export const achievements: Achievement[] = [
  {
    title: "NASA Space Apps Winner",
    detail: "Regional — built a fully working AI prototype in 48 hours",
    icon: "trophy",
  },
  {
    title: "Snapshare AI — Full-Time Offer",
    detail: "Converted from intern to Associate Full Stack Engineer",
    icon: "sparkles",
  },
  {
    title: "Python Django Full Stack",
    detail: "Certification",
    icon: "award",
  },
  {
    title: "HackerRank — Python",
    detail: "Certification",
    icon: "code",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export interface Education {
  id: string;
  degree: string;
  field?: string;
  institution: string;
  department?: string;
  start: string;
  end: string;
  score: string;
  scoreLabel: string;
  current?: boolean;
}

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Kannur University",
    department: "Department of IT",
    start: "2024",
    end: "2026",
    score: "8.78",
    scoreLabel: "CGPA",
    current: true,
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Kannur University",
    start: "2020",
    end: "2023",
    score: "7.36",
    scoreLabel: "CGPA",
  },
  {
    id: "plustwo",
    degree: "Higher Secondary (Plus Two)",
    field: "Science",
    institution: "IMNSGHSS Mayyil",
    start: "—",
    end: "March 2020",
    score: "81%",
    scoreLabel: "Score",
  },
];

export const personal = {
  name: "Anugrah M V",
  role: "Associate Full Stack Engineer",
  company: "Snapshare AI",
  email: "amvanugrah@gmail.com",
  phone: "+91 7356718496",
  github: "https://github.com/Anugrxh",
  linkedin: "https://www.linkedin.com/in/anugrah-m-v-187203271/",
  location: "Kerala, India",
  cgpa: "8.78",
  resumePath:
    "https://drive.google.com/uc?export=download&id=1q_op8d8HKv5TmEtVan4YaI4yiXfE0frL",
};
