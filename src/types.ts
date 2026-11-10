export type ProjectCategory = 'all' | 'fintech' | 'mobile' | 'web' | 'ecommerce' | 'ai';

export interface ProjectMetric {
  value: string;
  label: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  clientName: string;
  category: ProjectCategory;
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  challenge: string;
  solution: string;
  technologies: string[];
  metrics: ProjectMetric[];
  heroImage: string;
  screenshots: string[];
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  platformBadges: string[];
}

export interface ServicePackage {
  id: string;
  title: string;
  tagline: string;
  typicalTimeline: string;
  deliverables: string[];
  recommendedTech: string[];
  idealFor: string;
  focusArea: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  verifiedDeliverable: string;
}

export interface ScopeModule {
  id: string;
  name: string;
  description: string;
  sprintEffort: number; // in weeks
  costIndex: number;
  category: 'core' | 'fintech' | 'growth' | 'infra';
}

export interface ProjectScopeInput {
  platform: 'mobile' | 'web' | 'cross-platform' | 'fintech-superapp';
  selectedModules: string[];
  timelinePreference: 'standard' | 'accelerated';
}

export interface ProjectEstimateResult {
  recommendedStack: {
    frontend: string[];
    mobile: string[];
    backend: string[];
    database: string[];
  };
  estimatedWeeks: number;
  estimatedCostRange: {
    minUsd: number;
    maxUsd: number;
  };
  complexityRating: 'Moderate' | 'High' | 'Enterprise Scale';
  keyMilestones: string[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  projectType: string;
  budgetRange: string;
  message: string;
  configuredScope?: string;
}

export interface FormValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}
