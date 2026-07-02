export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: 'ml-ai' | 'web-dev' | 'python';
  image?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  isCurrent: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  grade: string;
  duration: string;
  location: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Web Development' | 'Databases & Tools' | 'Machine Learning & AI' | 'Core Concepts';
  level: number; // percentage out of 100
  iconName: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
}

export interface GitHubStatsData {
  username: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  contributions: number;
  streak: number;
}
