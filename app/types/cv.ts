export type SectionId =
  | 'profile'
  | 'about'
  | 'education'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'certificates'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ProfileFactItem {
  label: string;
  value: string;
}

export interface ProfileData {
  fullName: string;
  brandName: string;
  headline: string;
  location: string;
  photoUrl: string;
  tagline: string;
  facts: ProfileFactItem[];
}

export interface AboutData {
  leadParagraph: string;
  leadHighlights: string[];
  secondaryParagraph: string;
  directionNote: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  focus: string;
  current?: boolean;
}

export type SkillCategoryId =
  | 'cybersecurity'
  | 'networking'
  | 'systems'
  | 'programming'
  | 'commerce'
  | 'soft';

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  kind: 'Technical' | 'Non-Technical';
  icon: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  tag: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  techStack: string[];
  repoUrl: string | null;
  demoUrl: string | null;
  previewImage?: string | null;
}

export interface CertificateModule {
  id: string;
  title: string;
  completedAt: string;
  previewImage: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  summary: string;
  modules: CertificateModule[];
}

export interface ContactLinkItem {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  value: string;
  href: string;
  icon: string;
}

export interface CvDocument {
  nav: NavItem[];
  tickerItems: string[];
  profile: ProfileData;
  about: AboutData;
  education: EducationItem[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  contact: {
    availabilityNote: string;
    links: ContactLinkItem[];
  };
}
