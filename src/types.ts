export type LanguageCode = 'en' | 'bn' | 'hi';

export interface UserLocation {
  country: string;
  region: string;
  label: string;
  shortLabel: string;
  city?: string;
  source: 'ip_cf' | 'ip_lookup' | 'timezone' | 'manual' | 'fallback';
}

export interface CareerSummary {
  id: number;
  slug: string;
  title: string;
  category: string;
  is_niche: boolean;
  remote_friendly: boolean;
  earn_while_learn?: boolean;
  likes_count: number;
  summary: string;
  interest_tags: string[];
  try_it_week: string;
  status: string;
  translations?: Record<string, { title?: string; summary?: string }>;
  min_duration_months?: number;
  cost_tiers?: string[];
  route_types?: string[];
  resource_count: number;
  score?: number;
  reasons?: string[];
  best_path?: CareerPath | null;
  paths_preview?: Array<{
    country_code: string;
    region_code: string;
    entry_stage: string;
    route_type: string;
    duration_months: number;
    cost_tier: string;
    fee_estimate_local: string;
  }>;
}

export interface CareerPath {
  id?: number;
  country_code: string;
  region_code: string;
  entry_stage: string;
  route_type: string;
  route_title: string;
  steps: string[];
  syllabus_focus: string;
  duration_months: number;
  cost_tier: string;
  fee_estimate_local: string;
  source_url: string;
  last_verified_at?: string;
}

export interface StudyResource {
  id?: number;
  stage_label: string;
  title: string;
  provider: string;
  url: string;
  resource_type: string;
  cost_type: string;
  language: string;
}

export interface Scholarship {
  id: number;
  name: string;
  country_code: string;
  region_code: string;
  funding_type?: 'govt' | 'non_govt' | string;
  target_stages: string[];
  relevant_categories: string[];
  eligible_groups: string;
  income_limit: string;
  benefit_summary: string;
  official_url: string;
  open_window: string;
  status: string;
}

export interface CommunityStory {
  id: number;
  career_id?: number;
  career_slug?: string;
  career_title?: string;
  career_category?: string;
  author_name: string;
  author_location: string;
  institution?: string;
  is_educator?: number | boolean;
  background: string;
  story: string;
  advice_for_10th: string;
  likes_count: number;
}

export interface CareerDetailResponse {
  career: CareerSummary & {
    daily_reality: string;
    myths_vs_facts: Array<{ myth: string; fact: string }>;
  };
  paths: CareerPath[];
  resources: StudyResource[];
  scholarships: Scholarship[];
  stories: CommunityStory[];
}

export interface SubmissionItem {
  id: number;
  submission_type: string;
  target_slug: string;
  title: string;
  country_code: string;
  region_code: string;
  payload: Record<string, any>;
  source_url: string;
  contributor_name: string;
  status: string;
  reviewer_note?: string;
  created_at: string;
}
