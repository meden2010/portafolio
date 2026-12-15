export type Locale = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';

export type AppId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'services'
  | 'skills'
  | 'certificates'
  | 'events'
  | 'terminal'
  | 'contact'
  | 'trash';

export interface ClientItem {
  name: string;
  project: string;
  sector: string;
  period: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  stack: string[];
  type: string;
  repo: string;
  summary: string;
  highlights: string[];
  architectureNote: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  context: string;
  metric: string;
  problem: string;
  solution: string;
  impact: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  deliverable: string;
  description: string;
}

export interface SoftSkillItem {
  name: string;
  evidence: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  hours?: string;
  file: string;
}

export interface EventItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location: string;
  summary: string;
}

export interface TodoItem {
  text: string;
  done: boolean;
}

export interface PortfolioContent {
  heroPrefix: string;
  heroTitle: string;
  lockScreenHint: string;
  profile: {
    name: string;
    shortName: string;
    handle: string;
    role: string;
    tagline: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
    avatar: string;
    aboutParagraphs: string[];
    summary: string;
    availability: string;
    education: {
      degree: string;
      institution: string;
      period: string;
      location: string;
    };
    languages: { name: string; level: string }[];
    cvFiles: {
      ats_es: string;
      modern_es: string;
      ats_en: string;
      modern_en: string;
    };
    modelCredit: string;
  };
  stickyNote: {
    title: string;
    items: TodoItem[];
  };
  clients: ClientItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  caseStudies: CaseStudyItem[];
  services: ServiceItem[];
  skills: {
    testingAndQa: string[];
    ciCdAndManagement: string[];
    languagesAndData: string[];
    softSkills: SoftSkillItem[];
  };
  certificates: CertificateItem[];
  events: EventItem[];
  trashItems: { name: string; note: string }[];
  ui: {
    topBar: {
      contact: string;
      resume: string;
      replay3d: string;
      skipIntro: string;
      themeDark: string;
      themeLight: string;
    };
    apps: Record<AppId, { title: string; desktopLabel: string }>;
    labels: {
      openSource: string;
      caseStudies: string;
      clientsHeader: string;
      experienceHeader: string;
      problem: string;
      solution: string;
      impact: string;
      viewRepo: string;
      downloadCv: string;
      recommendedForLang: string;
      openPdf: string;
      requestService: string;
      technicalSkills: string;
      softSkills: string;
      testingQa: string;
      cicdMgmt: string;
      langsData: string;
      education: string;
      languages: string;
      credits: string;
      copyEmail: string;
      copied: string;
      sendEmail: string;
      mobileDockHint: string;
    };
  };
}
