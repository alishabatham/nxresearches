
export interface ProgramTier {
  label: string;
  fee: string;
  duration: string;
}

export interface ProgramItem {
  name: string;
  tiers?: ProgramTier[];
  fee?: string; // For single-price items
  description?: string;
}

export interface ProgramCategory {
  id: string;
  title: string;
  items: ProgramItem[];
  icon: string;
  tagline: string;
}

export interface JourneyStep {
  number: number;
  title: string;
  description: string;
  points: string[];
}

export interface MentorshipLevel {
  level: number;
  title: string;
  target: string;
  price?: string;
  benefits: string[];
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface ResearchArea {
  title: string;
  icon: string;
}

// Added missing interfaces for application constants
export interface FAQItem {
  q: string;
  a: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface Artifact {
  title: string;
  type: string;
  tags: string[];
  icon: string;
  complexity: string;
  status: string;
}
