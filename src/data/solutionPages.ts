import raw from './solutionPages.json';
import { ActiveTab } from '../types';

export interface SolutionPageData {
  slug: string;
  path: string;
  navLabel: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoTitle: string;
  description: string;
  h1: string;
  lead: string;
  image: string;
  webp: string;
  webp800: string;
  imageAlt: string;
  targetTab: ActiveTab;
  ctaLabel: string;
  benefits: { title: string; description: string }[];
  comparisonTitle: string;
  comparisonRows: string[][];
  exampleTitle: string;
  exampleBody: string;
  faqs: { q: string; a: string }[];
  relatedArticleSlugs: string[];
  relatedSolutions: string[];
}

export const SOLUTION_PAGES = raw as SolutionPageData[];

export const getSolutionBySlug = (slug: string | undefined): SolutionPageData | undefined =>
  slug ? SOLUTION_PAGES.find((p) => p.slug === slug) : undefined;
