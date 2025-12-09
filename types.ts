export interface Job {
  id: string;
  title: string;
  employer: string;
  location: string;
  type: 'Vollzeit' | 'Teilzeit' | 'Minijob' | 'Ausbildung';
  category: JobCategory;
  salaryRange?: string;
  postedDate: string;
  description: string;
  isFeatured?: boolean;
}

export enum JobCategory {
  NURSING = 'Pflegefachkraft',
  ELDERLY_CARE = 'Altenpflege',
  MEDICAL_ASSISTANT = 'MFA',
  THERAPY = 'Therapie',
  DOCTOR = 'Arzt/Ärztin',
  ADMIN = 'Verwaltung'
}

export interface ContentSection {
  title: string;
  content: string; // Markdown-like string or HTML string
  imageSeed?: number;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}