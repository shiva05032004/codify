export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  education: Array<{
    degree: string;
    university: string;
    location: string;
    duration: string;
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    location: string;
    description: string[];
  }>;
  projects: Array<{
    title: string;
    linkLabel: string;
    url: string;
    description: string;
  }>;
  skills: {
    [category: string]: string[];
  };
  achievements: string[];
  customSections: {
    [sectionName: string]: any;
  };
}

export interface JDAnalysis {
  insights: string;
}