import { createAdminClient } from "@/lib/supabase";
import { cookies } from "next/headers";
import { createClient } from '@supabase/supabase-js';

export const getTechColor = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes("java") && !t.includes("javascript")) return "bg-orange-100/80 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400";
  if (t.includes("dart") || t.includes("flutter")) return "bg-cyan-100/80 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400";
  if (t.includes("javascript") || t.includes("js")) return "bg-yellow-100/80 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
  if (t.includes("python")) return "bg-blue-100/80 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
  if (t.includes("php")) return "bg-indigo-100/80 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400";
  if (t.includes("react") || t.includes("next")) return "bg-sky-100/80 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400";
  if (t.includes("firebase") || t.includes("supabase") || t.includes("database") || t.includes("sql")) return "bg-amber-100/80 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400";
  if (t.includes("css") || t.includes("tailwind")) return "bg-fuchsia-100/80 text-fuchsia-600 dark:bg-fuchsia-900/30 dark:text-fuchsia-400";
  if (t.includes("html")) return "bg-rose-100/80 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400";
  if (t.includes("c++") || t.includes("c")) return "bg-emerald-100/80 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400";
  if (t.includes("ai") || t.includes("machine learning")) return "bg-purple-100/80 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400";
  
  return "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
};
import type {
  Project,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  Achievement,
  SocialLink,
} from "@/types";

// ─── Static Fallbacks ─────────────────────────────────────────────────────────

const staticPersonalInfo = {
  name: "Timon Biswas",
  tagline: "CSE Student · AI & ML Enthusiast · Competitive Programmer · Vocalist",
  bio: "I am a student of the Computer Science and Engineering (CSE) department at Shanto-Mariam University of Creative Technology. I'm passionate about coding and software development. My goal is to specialize in Artificial Intelligence (AI) and create intelligent systems that can enhance human capabilities and solve real-world problems.",
  bioExtended:
    "I have a strong foundation in programming languages such as C, C++, and Java, and I am currently learning Android development and exploring AI and machine learning technologies. I believe in continuous learning and always aim to improve my skills. In addition to my academic pursuits, I am also involved in competitive programming on platforms like Codeforces.",
  location: "Dhaka, Bangladesh",
  email: "timonbiswas33@gmail.com",
  phone: "+8801779976858",
  profileImage: "/profile.jpg",
  logoImage: "/images/logo.png",
  university: "Shanto-Mariam University of Creative Technology",
  studentId: "241071015",
  batch: "34th",
  stats: {
    certificates: "4+",
    icpc_rank: "Honorable Mention",
    languages: "Java/C++/PHP",
    projects: "14+",
    siteCopy: {
      heroEyebrow: "Clean 3D portfolio refresh",
      heroSummary: "A clean, professional portfolio built with stronger depth, sharper hierarchy, and a more polished 3D presence.",
      heroPanelTitle: "Designing with depth",
      heroPanelSubtitle: "Profile Focus",
      aboutLabel: "01 // The Journey",
      aboutTitle: "Engineering with Purpose & Precision.",
      skillsLabel: "02 // The Stack",
      skillsTitle: "Technical Expertise",
      projectsLabel: "03 // The Forge",
      projectsTitle: "Selected Creations",
      experienceLabel: "04 // The Tenure",
      experienceTitle: "Professional Path",
      educationLabel: "05 // The Foundation",
      educationTitle: "Academic Background",
      achievementsLabel: "06 // The Recognition",
      achievementsTitle: "Awards & Certificates",
      contactLabel: "09 // The Connection",
      contactTitle: "Let's build the exceptional together.",
      contactSummary: "Currently seeking new opportunities and architectural challenges. If you have a project in mind, let's start the conversation.",
    },
  },
  announcement: {
    text: "",
    link: "",
    active: false
  }
};

const staticSocialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/Ti838", icon: "FiGithub" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/timon-biswas-83493a328/", icon: "FiLinkedin" },
  { label: "Codeforces", url: "https://codeforces.com/profile/Timon15", icon: "FiCode" },
  { label: "BITA STUDIO", url: "https://bita-studio.vercel.app/", icon: "FiGlobe" },
  { label: "WhatsApp", url: "https://wa.me/+8801779976858", icon: "FiMessageCircle" },
];

const staticProjects: Project[] = [
  {
    id: "philomedis-mobile",
    title: "Philomedis Mobile App",
    description: "A comprehensive medical management mobile application developed natively. Built to handle complex healthcare operations and patient records.",
    techStack: ["Java", "Android SDK", "Firebase"],
    featured: true,
    githubUrl: "https://github.com/Ti838/philomedisMobile-app",
    status: "in-progress"
  },
  {
    id: "speed-guard",
    title: "Speed Guard",
    description: "A mobile application focused on tracking and safety, built entirely with Dart and Flutter for a seamless cross-platform experience.",
    techStack: ["Dart", "Flutter"],
    featured: true,
    githubUrl: "https://github.com/Ti838/Speed-Guard",
    status: "completed"
  },
  {
    id: "hostel-management",
    title: "Hostel Management System",
    description: "A robust system for managing hostel operations, including resident tracking, allocations, and administrative tasks.",
    techStack: ["JavaScript", "Full-Stack"],
    featured: true,
    githubUrl: "https://github.com/Ti838/Hostel-Management",
    status: "completed"
  },
  {
    id: "bank-transaction",
    title: "Bank Transaction System",
    description: "A secure financial transaction simulation system with object-oriented architectures implemented in both PHP and Python.",
    techStack: ["Python", "PHP"],
    featured: true,
    githubUrl: "https://github.com/Ti838/Bank-Transaction-system---python-version",
    status: "completed"
  },
  {
    id: "subscribly",
    title: "Subscribly App",
    description: "A seamless subscription tracking and management platform offering deep insights into recurring costs and usage.",
    techStack: ["JavaScript", "HTML", "CSS"],
    featured: true,
    githubUrl: "https://github.com/Ti838/Subscribly",
    status: "completed"
  },
  {
    id: "jerry-ai",
    title: "Jerry AI Integration",
    description: "An interactive AI companion featuring real-time conversational intelligence with a clean web interface.",
    techStack: ["JavaScript", "Artificial Intelligence", "CSS"],
    featured: true,
    githubUrl: "https://github.com/Ti838/jerry",
    status: "completed"
  }
];

const staticSkillCategories: SkillCategory[] = [
  {
    category: "Languages",
    icon: "FiCode",
    skills: [
      { name: "Java", level: 85 },
      { name: "C/C++", level: 90 },
      { name: "JavaScript/TS", level: 75 },
      { name: "PHP", level: 70 },
      { name: "Python", level: 60 },
      { name: "Dart", level: 55 },
    ],
  },
  {
    category: "Frameworks & Tools",
    icon: "FiTool",
    skills: [
      { name: "Android SDK", level: 70 },
      { name: "Next.js", level: 65 },
      { name: "Flutter", level: 50 },
      { name: "Git & GitHub", level: 85 },
    ],
  },
  {
    category: "Competitive Programming",
    icon: "FiAward",
    skills: [
      { name: "Data Structures", level: 80 },
      { name: "Algorithms", level: 78 },
      { name: "Problem Solving", level: 82 },
      { name: "ICPC", level: 70 },
    ],
  },
  {
    category: "Creative Skills",
    icon: "FiMusic",
    skills: [
      { name: "Vocal Performance", level: 75 },
      { name: "Stage Presence", level: 70 },
    ],
  },
];

const staticExperiences: ExperienceItem[] = [
  {
    id: "jerry-ai",
    title: "AI Developer — Jerry AI Voice Assistant",
    type: "work",
    duration: "2026 – Present",
    description: "Built an advanced voice assistant equipped with Hugging Face free AI models and PC/Android automation capabilities. Key features include background listening with a wake word and a unified server process.",
    tags: ["Python", "Hugging Face API", "AI Agent"],
  },
  {
    id: "philomedis-web",
    title: "Full Stack Developer — Philomedis Web App",
    type: "work",
    duration: "2025 – Present",
    description: "Developed the core web infrastructure for Philomedis, a hospital management ecosystem. Implemented secure database schemas and responsive dashboard interfaces.",
    tags: ["Next.js", "Supabase", "Tailwind CSS"],
  },
  {
    id: "medical-app-dev",
    title: "Solo Developer — Philomedis Mobile App",
    type: "work",
    duration: "2026 – Present",
    description: "Developing a comprehensive medical management application designed to streamline hospital operations, including patient record management and appointment scheduling.",
    tags: ["Java", "Firebase", "Android Studio"],
  },
  {
    id: "task-management-dev",
    title: "Full Stack Developer — Task Management System",
    type: "work",
    duration: "2026",
    description: "Developed a modern task management application featuring a Next.js drag-and-drop board, secure user authentication, and real-time database updates.",
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
  },
  {
    id: "competitive-programmer",
    title: "Competitive Programmer (ICPC)",
    type: "competition",
    duration: "2023 – Present",
    description: "Actively participating in competitive programming on platforms like Codeforces and LeetCode. Earned an Honorable Mention at the ICPC Asia Dhaka Preliminary 2024.",
    tags: ["Codeforces", "LeetCode", "ICPC", "C++"],
  },
];

const staticEducation: EducationItem[] = [
  {
    id: "smuct",
    institution: "Shanto-Mariam University of Creative Technology",
    degree: "Bachelor of Science in Computer Science and Engineering (CSE)",
    duration: "2024 – Present",
    logoUrl: "/images/university-logo.png",
    url: "https://smuct.ac.bd/",
    details: ["Batch: 34th", "Student ID: 241071015"],
  },
  {
    id: "notre-dame",
    institution: "Notre Dame College, Mymensingh",
    degree: "Higher Secondary Certificate (HSC)",
    field: "Science",
    duration: "Passed 2023",
    logoUrl: "/images/college-logo.png",
    url: "https://ndcm.edu.bd/",
  },
  {
    id: "osmanpur",
    institution: "Osmanpur High School",
    degree: "Secondary School Certificate (SSC)",
    field: "Science",
    duration: "Passed 2021",
    logoUrl: "/images/school-logo.jpg",
  },
];

const staticAchievements: Achievement[] = [
  {
    id: "icpc-2024",
    title: "ICPC Asia Dhaka Preliminary 2024",
    description:
      "Honorable Mention in the Online Preliminary Contest, 03 October – 09 November 2024, awarded by ICPC Executive Director William B. Poucher, Ph.D.",
    imageUrl: "/images/cert-icpc.png",
    category: "competitive-programming",
    date: "November 2024",
    issuer: "ICPC Foundation",
  },
  {
    id: "green-skills",
    title: "Green Skills for Future Employability",
    description:
      "Successfully completed on 6th March 2025, instructed by Joya Chowdhury, Education Specialist, The World Bank.",
    imageUrl: "/images/cert-green-skills.png",
    category: "academic",
    date: "March 2025",
    issuer: "FutureNation / UNDP",
  },
  {
    id: "sdg-primer",
    title: "The SDG Primer",
    description:
      "Completed on 14th October 2024, instructed by A. Z. M. Saleh, Monitoring & Evaluation Analyst, UNDP Bangladesh.",
    imageUrl: "/images/cert-sdg.png",
    category: "academic",
    date: "October 2024",
    issuer: "FutureNation / UNDP Bangladesh",
  },
  {
    id: "british-council",
    title: "English Online Self-Study: Daily Life (Level A2)",
    description:
      "Completed a 36-hour course on 24th February 2025, offered by the British Council.",
    imageUrl: "/images/cert-british-council.png",
    category: "academic",
    date: "February 2025",
    issuer: "British Council",
  },
];

// ─── Supabase Fetchers (Robust Implementation) ────────────────────────────────

export async function getPersonalInfo() {
  const supabase = createAdminClient();
  if (!supabase) return staticPersonalInfo;
  
  const { data, error } = await supabase.from("personal_info").select("*").eq("id", 1).maybeSingle();
  if (error || !data) return staticPersonalInfo;

  return {
    ...staticPersonalInfo,
    ...data,
    bioExtended: data.bio_extended || staticPersonalInfo.bioExtended,
    profileImage: data.profile_image || staticPersonalInfo.profileImage,
    logoImage: data.logo_image || staticPersonalInfo.logoImage,
    studentId: data.student_id || staticPersonalInfo.studentId,
    stats: { 
      ...staticPersonalInfo.stats, 
      ...(data.stats || {}),
      siteCopy: { ...staticPersonalInfo.stats.siteCopy, ...(data.stats?.siteCopy || {}) }
    },
  };
}

export async function getProjects(): Promise<Project[]> {
  let dbProjects: Project[] = [];
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        dbProjects = data.map((p: any) => ({
          id: p.id,
          title: p.title,
          description: p.description || "",
          techStack: p.tags || p.tech_stack || [],
          imageUrl: p.image_url || undefined,
          liveUrl: p.live_url || "",
          githubUrl: p.github_url || "",
          featured: p.featured ?? true,
          status: (p.status as Project["status"]) || "completed",
        }));
      }
    } catch (err) {
      console.warn("Supabase projects fetch failed, falling back:", err);
    }
  }

  let githubProjects: Project[] = [];
  try {
    const res = await fetch("https://api.github.com/users/Ti838/repos?sort=updated&direction=desc&per_page=100", {
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const repos = await res.json();
      const excluded = ["ti838", "portfolio", "readme", "sandbox", "test"];
      githubProjects = repos
        .filter((repo: any) => {
          const name = repo.name.toLowerCase();
          return !repo.fork && !excluded.some((ex) => name.includes(ex));
        })
        .map((repo: any) => {
          const nameLower = repo.name.toLowerCase();
          let liveUrl = repo.homepage || "";
          if (nameLower === "nextgen") {
            liveUrl = "https://nextgenyouthclub.vercel.app/";
          }
          return {
            id: repo.name,
            title: repo.name.replace(/-/g, " ").replace(/_/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()),
            description: repo.description || "An innovative project developed by Timon Biswas.",
            techStack: repo.language ? [repo.language, ...(repo.topics || [])].slice(0, 4) : (repo.topics || []).slice(0, 4),
            githubUrl: repo.html_url,
            liveUrl,
            featured: true,
            status: nameLower.includes("philomedis") ? "in-progress" : "completed",
          } as Project;
        });
    }
  } catch (err) {
    console.error("Failed to fetch GitHub projects:", err);
  }

  if (dbProjects.length > 0) {
    const dbUrls = new Set(dbProjects.map((p) => (p.githubUrl || "").toLowerCase()).filter(Boolean));
    const dbTitles = new Set(dbProjects.map((p) => p.title.toLowerCase()));
    const extraGithub = githubProjects.filter(
      (gp) =>
        (!gp.githubUrl || !dbUrls.has(gp.githubUrl.toLowerCase())) &&
        !dbTitles.has(gp.title.toLowerCase())
    );
    return [...dbProjects, ...extraGithub];
  }

  return githubProjects.length > 0 ? githubProjects : staticProjects;
}

export async function getSkills() {
  const supabase = createAdminClient();
  if (!supabase) return staticSkillCategories;
  
  const { data: categories, error: ce } = await supabase.from("skill_categories").select("*").order("sort_order", { ascending: true });
  const { data: skills, error: se } = await supabase.from("skills").select("*").order("sort_order", { ascending: true });
  
  if (ce || se || !categories || categories.length === 0) return staticSkillCategories;

  const iconMap: Record<string, string> = {
    "Languages": "FiCode",
    "Frameworks & Tools": "FiTool",
    "Competitive Programming": "FiAward",
    "Creative Skills": "FiMusic"
  };

  return categories.map(cat => ({
    ...cat,
    category: cat.name,
    icon: iconMap[cat.name] || "FiLink",
    skills: skills ? skills.filter(s => s.category_id === cat.id).map(s => ({ ...s, level: s.proficiency || s.level })) : []
  }));
}

export async function getExperiences() {
  const supabase = createAdminClient();
  if (!supabase) return staticExperiences;
  const { data, error } = await supabase.from("experiences").select("*").order("sort_order", { ascending: true });
  return (error || !data || data.length === 0) ? staticExperiences : data;
}

export async function getEducation() {
  const supabase = createAdminClient();
  if (!supabase) return staticEducation;
  const { data, error } = await supabase.from("education").select("*").order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return staticEducation;
  return data.map(e => ({ ...e, logoUrl: e.logo_url }));
}

export async function getAchievements() {
  const supabase = createAdminClient();
  if (!supabase) return staticAchievements;
  const { data, error } = await supabase.from("achievements").select("*").order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return staticAchievements;
  return data.map(a => ({ ...a, imageUrl: a.image_url }));
}

export async function getSocialLinks() {
  const supabase = createAdminClient();
  if (!supabase) return staticSocialLinks;
  const { data, error } = await supabase.from("social_links").select("*").order("sort_order", { ascending: true });
  return (error || !data || data.length === 0) ? staticSocialLinks : data;
}

export async function getSiteSettingsMap(): Promise<Record<string, string>> {
  const supabase = createAdminClient();
  if (!supabase) return {};
  const { data, error } = await supabase.from("site_settings").select("key, value");
  if (error || !data) return {};
  const map: Record<string, string> = {};
  for (const row of data) {
    if (row.key && row.value !== null && row.value !== undefined) {
      map[row.key] = row.value;
    }
  }
  return map;
}
