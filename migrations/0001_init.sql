-- Career Atlas: Future-proof Worldwide D1 (SQLite) Schema
-- Designed for zero-login student discovery, regional + global pathways,
-- 100% free study resources, matched scholarships, and community + AI curation.

DROP TABLE IF EXISTS community_stories;
DROP TABLE IF EXISTS study_resources;
DROP TABLE IF EXISTS career_paths;
DROP TABLE IF EXISTS scholarships;
DROP TABLE IF EXISTS submissions;
DROP TABLE IF EXISTS careers;

CREATE TABLE careers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Cyber & Tech', 'Pure Science & Research', 'Healthcare & Life Sciences', 'Creative & Design', 'Engineering & Trades', 'Law, Policy & Society', 'Business & Finance', 'Aviation & Future Mobility'
  is_niche INTEGER NOT NULL DEFAULT 0, -- 1 = non-traditional / beyond doctor-engineer-gov-iti
  summary TEXT NOT NULL,
  daily_reality TEXT NOT NULL,
  myths_vs_facts_json TEXT NOT NULL, -- JSON array of { myth, fact }
  interest_tags_json TEXT NOT NULL, -- JSON array of tag slugs
  try_it_week TEXT NOT NULL, -- Free micro-project a 10th grader can try this week
  remote_friendly INTEGER NOT NULL DEFAULT 0,
  earn_while_learn INTEGER NOT NULL DEFAULT 0,
  likes_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'verified', -- 'verified' | 'community_review' | 'ai_draft'
  translations_json TEXT NOT NULL DEFAULT '{}', -- i18n ready: { bn: {...}, hi: {...} }
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_careers_slug ON careers(slug);
CREATE INDEX idx_careers_category ON careers(category);
CREATE INDEX idx_careers_status ON careers(status);

CREATE TABLE career_paths (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  career_id INTEGER NOT NULL,
  country_code TEXT NOT NULL, -- 'IN', 'GLOBAL', 'US', 'UK', etc.
  region_code TEXT NOT NULL DEFAULT 'ALL', -- 'IN-WB', 'IN-MH', 'ALL', etc.
  entry_stage TEXT NOT NULL, -- 'after_10th' | 'after_12th' | 'college_switch' | 'any'
  route_type TEXT NOT NULL, -- 'degree' | 'diploma_vocational' | 'skill_first' | 'research'
  route_title TEXT NOT NULL,
  steps_json TEXT NOT NULL, -- JSON array of strings (step-by-step roadmap)
  syllabus_focus TEXT NOT NULL, -- Key subjects & entrance exams
  duration_months INTEGER NOT NULL,
  cost_tier TEXT NOT NULL, -- 'free' | 'low_govt' | 'moderate' | 'high'
  fee_estimate_local TEXT NOT NULL,
  source_url TEXT NOT NULL,
  last_verified_at TEXT NOT NULL DEFAULT (date('now')),
  FOREIGN KEY (career_id) REFERENCES careers(id) ON DELETE CASCADE
);

CREATE INDEX idx_paths_career ON career_paths(career_id);
CREATE INDEX idx_paths_region ON career_paths(country_code, region_code);
CREATE INDEX idx_paths_stage ON career_paths(entry_stage);

CREATE TABLE study_resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  career_id INTEGER NOT NULL,
  stage_label TEXT NOT NULL, -- '1. Foundations' | '2. Core Syllabus' | '3. Hands-On / Practice'
  title TEXT NOT NULL,
  provider TEXT NOT NULL,
  url TEXT NOT NULL,
  resource_type TEXT NOT NULL, -- 'syllabus' | 'textbook' | 'course' | 'lab' | 'archive'
  cost_type TEXT NOT NULL DEFAULT '100% Free', -- '100% Free' | 'Free Tier' | 'Free Audit'
  language TEXT NOT NULL DEFAULT 'English',
  is_link_healthy INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (career_id) REFERENCES careers(id) ON DELETE CASCADE
);

CREATE INDEX idx_resources_career ON study_resources(career_id);

CREATE TABLE scholarships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  country_code TEXT NOT NULL, -- 'IN', 'GLOBAL', etc.
  region_code TEXT NOT NULL DEFAULT 'ALL', -- 'IN-WB', 'ALL', etc.
  funding_type TEXT NOT NULL DEFAULT 'govt', -- 'govt' | 'non_govt'
  target_stages_json TEXT NOT NULL, -- JSON array: ['after_10th', 'after_12th', 'research']
  relevant_categories_json TEXT NOT NULL, -- JSON array or ['ALL']
  eligible_groups TEXT NOT NULL,
  income_limit TEXT NOT NULL,
  benefit_summary TEXT NOT NULL,
  official_url TEXT NOT NULL,
  open_window TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'verified',
  last_verified_at TEXT NOT NULL DEFAULT (date('now'))
);

CREATE INDEX idx_scholarships_region ON scholarships(country_code, region_code);
CREATE INDEX idx_scholarships_funding ON scholarships(funding_type);

CREATE TABLE community_stories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  career_id INTEGER NOT NULL,
  author_name TEXT NOT NULL,
  author_location TEXT NOT NULL,
  institution TEXT NOT NULL DEFAULT '',
  is_educator INTEGER NOT NULL DEFAULT 0,
  background TEXT NOT NULL,
  story TEXT NOT NULL,
  advice_for_10th TEXT NOT NULL,
  likes_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'verified',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (career_id) REFERENCES careers(id) ON DELETE CASCADE
);

CREATE INDEX idx_stories_career ON community_stories(career_id);

CREATE TABLE submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  submission_type TEXT NOT NULL, -- 'new_career' | 'scholarship' | 'story' | 'correction' | 'ai_draft'
  target_slug TEXT,
  title TEXT NOT NULL,
  country_code TEXT DEFAULT 'GLOBAL',
  region_code TEXT DEFAULT 'ALL',
  payload_json TEXT NOT NULL,
  source_url TEXT,
  contributor_name TEXT DEFAULT 'Anonymous Volunteer',
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'approved' | 'rejected'
  reviewer_note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_submissions_status ON submissions(status);
