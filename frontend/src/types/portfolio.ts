export interface PersonalInfo {
  name: string;
  location: string;
  email: string;
  linkedin: string;
  tagline: string;
  bio: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  year_range: string;
  description?: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  year_range: string;
  description: string;
  tags: string[];
}

export interface ProjectShowcase {
  slug: string;
  title: string;
  category: string;
  client: string | null;
  role: string;
  description: string;
  images: string[];
  mockup_type: 'phone' | 'laptop' | 'magazine' | 'photo_grid';
  tags: string[];
}

export interface PortfolioData {
  personal_info: PersonalInfo;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectShowcase[];
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}
