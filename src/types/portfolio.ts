export type Lang = 'es' | 'en';
export type ProjectCategory = 'Todos' | 'Full-Stack' | 'Mobile' | 'Backend' | 'Desktop';
 
export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedText;
  date: LocalizedText;
  category: Exclude<ProjectCategory, 'Todos'>;
  featured: boolean;
  coverImage: string;
  gallery?: string[];
  shortDescription: LocalizedText;
  architectureDetails: LocalizedList;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface SkillGroup {
  category: LocalizedText;
  items: string[];
}

export interface StatMetric {
  value: string;
  label: LocalizedText;
}

export interface EducationItem {
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  details?: LocalizedText;
}

export interface CourseItem {
  title: LocalizedText;
  issuer: string;
  date: string;
  credentialUrl?: string;
}