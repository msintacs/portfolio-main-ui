export interface EducationItem {
  school: string;
  major: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface CoreCapability {
  title: string;
  description: string;
}

export interface IntroBlock {
  title: string;
  body: string;
}

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  email: string;
  github: string;
  githubLabel: string;
  introBlocks: IntroBlock[];
  careerIntroSummary: string[];
  summaryKeywords: string[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CareerSummaryItem {
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface CareerProjectDetail {
  id: string;
  title: string;
  shortKeywords: string[];
  period: string;
  tech: string[];
  role?: string;
  overview: string;
  tasks: string[];
  result: string;
}

export interface PersonalProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  status: 'live' | 'wip';
  liveUrl?: string;
  githubUrl?: string;
}

export type TabId = 'profile' | 'skills' | 'career' | 'projects';
