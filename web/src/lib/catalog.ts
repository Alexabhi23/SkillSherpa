export interface SkillOption {
  skill_id: string;
  name: string;
  category: string;
}

export const SKILL_CATALOG: SkillOption[] = [
  { skill_id: "python", name: "Python", category: "Languages" },
  { skill_id: "sql", name: "SQL", category: "Data" },
  { skill_id: "javascript", name: "JavaScript", category: "Languages" },
  { skill_id: "typescript", name: "TypeScript", category: "Languages" },
  { skill_id: "react", name: "React", category: "Frontend" },
  { skill_id: "nextjs", name: "Next.js", category: "Frontend" },
  { skill_id: "fastapi", name: "FastAPI", category: "Backend" },
  { skill_id: "rest_api", name: "REST APIs", category: "Backend" },
  { skill_id: "postgresql", name: "PostgreSQL", category: "Data" },
  { skill_id: "git", name: "Git & GitHub", category: "Core" },
  { skill_id: "docker", name: "Docker", category: "DevOps" },
  { skill_id: "linux", name: "Linux CLI", category: "Core" },
  { skill_id: "testing", name: "Automated Testing", category: "Core" },
  { skill_id: "system_design", name: "System Design", category: "Architecture" },
  { skill_id: "pandas", name: "Pandas & NumPy", category: "Data" },
  { skill_id: "statistics", name: "Statistics", category: "Data" },
  { skill_id: "ml_basics", name: "ML Fundamentals", category: "AI / ML" },
  { skill_id: "ci_cd", name: "CI/CD Pipelines", category: "DevOps" },
];

export const INTEREST_OPTIONS: string[] = [
  "Backend APIs",
  "Frontend UI",
  "Data Analysis",
  "Machine Learning",
  "Cloud & DevOps",
  "Databases",
  "Developer Tools",
  "System Architecture",
];

export const GOAL_ROLE_OPTIONS: { id: string; label: string }[] = [
  { id: "backend_engineer", label: "Backend Engineer" },
  { id: "frontend_engineer", label: "Frontend Engineer" },
  { id: "fullstack_engineer", label: "Fullstack Engineer" },
  { id: "data_analyst", label: "Data Analyst" },
  { id: "ml_engineer", label: "ML Engineer" },
  { id: "devops_engineer", label: "DevOps Engineer" },
];

export const EDUCATION_OPTIONS: string[] = [
  "B.Tech / B.E.",
  "B.Sc / BCA",
  "M.Tech / MCA",
  "M.Sc",
  "Self-taught / Bootcamp",
  "Working Professional",
];

export const LEVEL_LABELS: Record<number, string> = {
  0: "0 - NONE",
  1: "1 - BASIC",
  2: "2 - WORKING",
  3: "3 - STRONG",
};
