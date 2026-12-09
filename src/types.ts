import type { ProjectCategoryId } from './data/projectCategories';

export type Language = 'en' | 'ar';

export type ProjectStatus = 'showcase' | 'in-progress' | 'prototype' | 'dropped' | 'internal';
export type ProjectStage = 'early' | 'not-published' | 'published' | 'wide-distributed' | 'sold';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface PortfolioRepository {
  github?: string;
  branch?: string;
  sync?: 'github' | 'local-only' | 'parent-workspace' | 'not-applicable';
}

export interface PortfolioSource {
  workspace: string;
  last_reviewed: string;
}

export interface Project {
  id: string;
  slug: string;
  title: BilingualText;
  description: BilingualText;
  meta: BilingualText;
  category: string; // legacy platform/category metadata, not public domain grouping
  primaryCategoryId?: ProjectCategoryId;
  portfolioVisibility?: 'listed' | 'unlisted' | 'removed';
  showcasePriority?: number;
  client: BilingualText;
  role: BilingualText;
  year: string;
  liveUrl?: string;
  nativePreview?: true;
  screenshotPreview?: true;
  logoSrc?: string;
  imageSrc: string;
  galleryImages: string[];
  contentMDX: BilingualText;
  isPublished: boolean;
  featured: boolean;
  tags: string[];
  status?: ProjectStatus;
  stage?: ProjectStage;
  features?: BilingualText[];
  progress?: BilingualText;
  issues?: BilingualText[];
  suggestions?: BilingualText[];
  repository?: PortfolioRepository;
  mergedInto?: {
    projectSlug: string;
    toolUrl?: string;
    mergedAt?: string;
  };
  source?: PortfolioSource;
}

export interface Profile {
  name: BilingualText;
  title: BilingualText;
  bio: BilingualText;
  location: BilingualText;
  avatar: string;
  email: string;
  github?: string;
  twitter?: string;
  linkedin?: string;
  behance?: string;
  dribbble?: string;
  resumeUrl?: string;
  skills: string[];
}
