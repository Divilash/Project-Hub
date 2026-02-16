
export enum Difficulty {
  Mini = 'Mini',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
  Hackathon = 'Hackathon'
}

export enum Domain {
  Web = 'Web Development',
  AI_ML = 'AI/ML',
  Cybersecurity = 'Cybersecurity',
  Mobile = 'Mobile Dev',
  DataScience = 'Data Science',
  Blockchain = 'Blockchain',
  DevOps = 'Cloud/DevOps',
  IoT = 'IoT/Embedded Systems'
}

export interface ProjectIdea {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  useCase: string;
  techStack: string[];
  difficulty: Difficulty;
  timeToComplete: string;
  resumeValue: string;
  features: string[];
  learningOutcomes: string[];
  roadmap: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  priceRange: string;
  icon: string;
}

export interface HelpRequest {
  name: string;
  email: string;
  college: string;
  projectType: string;
  deadline: string;
  budgetRange: string;
  helpType: 'Guidance' | 'Mentorship' | 'Custom Development';
  description: string;
}
