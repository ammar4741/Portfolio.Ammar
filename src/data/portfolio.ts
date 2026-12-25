export const profile = {
  name: "Mohammad Ammar",
  brand: "Mohammad Ammar",
  title: "AI-Powered Full-Stack Developer",
  tagline: "Building smarter digital experiences with AI and modern web technologies.",
  email: "mdammar.404741@gmail.com",
  whatsappUsername: "ammar4741",
  whatsappUrl: "https://wa.me/8801923404741",
  socials: [
    { name: "GitHub", label: "@ammar4741", url: "https://github.com/ammar4741" },
    { name: "LinkedIn", label: "Mohammad Ammar", url: "https://www.linkedin.com/in/mohammad-ammar-186447357/" },
    { name: "X", label: "@Ammar404741", url: "https://x.com/Ammar404741" },
    { name: "Instagram", label: "@ammar._4741", url: "https://www.instagram.com/ammar._4741/" },
    { name: "Facebook", label: "Facebook Profile", url: "https://www.facebook.com/share/166KEJcako/?mibextid=qi2Omg" },
  ],
};

export const skillGroups = [
  {
    category: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  { category: "Authentication", skills: ["Better Auth", "Session Management", "Protected Routes"] },
  { category: "Backend", skills: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Database & ORM", skills: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma"] },
  {
    category: "Tools & workflow",
    skills: ["Git", "GitHub", "VS Code", "npm", "Vercel", "AI-assisted development", "n8n fundamentals"],
  },
];

export type Project = {
  name: string;
  category: string;
  description: string;
  contribution: string;
  stack: string[];
  image: string;
  status: "In Progress" | "Completed" | "Planning";
  github?: string;
  liveDemo?: string;
};

export const projects: Project[] = [
  {
    name: "Golden Tailors",
    category: "Product Catalog Website",
    description: "A responsive tailoring and product-catalogue experience for a Makkah-based business.",
    contribution: "Frontend implementation, responsive layouts, product presentation and deployment workflow.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    image: "/images/placeholder.webp",
    status: "In Progress",
    github: "https://github.com/ammar4741/Golden-Tailors-Project",
  },
  {
    name: "Hotel Blueprint",
    category: "Hotel Website",
    description: "A luxury-hotel website project focused on polished presentation and responsive user experience.",
    contribution: "Building the frontend and practicing modern component-based architecture.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/placeholder.webp",
    status: "In Progress",
  },
  {
    name: "School Management",
    category: "School Management System",
    description: "A single-institution school management platform concept with academic, attendance, finance and CMS modules.",
    contribution: "Requirements, architecture planning and modular frontend development.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    image: "/images/placeholder.webp",
    status: "In Progress",
  },
  {
    name: "Personal Portfolio",
    category: "Portfolio Website",
    description: "A personal developer portfolio presenting selected work, skills and contact information.",
    contribution: "Personalization, content integration, component cleanup and quality improvements.",
    stack: ["React", "TypeScript", "Three.js", "GSAP", "Vite"],
    image: "/images/placeholder.webp",
    status: "In Progress",
  },
];
