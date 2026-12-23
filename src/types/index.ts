export interface ContactLink {
  id: "linkedin" | "github" | "email";
  label: string;
  href: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export type ProjectCategory =
  | "Todos"
  | "Dados & ML"
  | "IA & Agentes"
  | "Automação & Cloud"
  | "Dados & Produtos";

export interface ProjectCase {
  slug: string;
  title: string;
  tag: string;
  category: Exclude<ProjectCategory, "Todos">;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  href: string;
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
}

export interface BootLine {
  prompt: string;
  text: string;
  className: string;
}
