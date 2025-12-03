export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveLink: string;
  githubLink: string;
  stats?: { label: string; value: string }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SkillCategory {
  FRONTEND = 'Frontend',
  BACKEND = 'Backend',
  DATA = 'Data / Infra'
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: SkillCategory;
}