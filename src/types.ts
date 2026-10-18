export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  startingPrice: string;
  category: 'web-app' | 'automation' | 'enterprise' | 'marketing';
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectTitle?: string;
  avatar?: string;
  rating?: number;
}

export interface Project {
  id: string;
  clientName: string;
  clientCompany?: string;
  projectTitle: string;
  projectDescription: string;
  status: "live" | "in-development" | "coming-soon";
  industry: string;
  servicesProvided: string[];
  technology: string[];
  projectImage?: string;
  clientLogo?: string;
  websiteUrl?: string;
  liveUrl?: string;
  testimonial?: string;
  testimonialAuthor?: string;
  testimonialRole?: string;
  testimonialPhoto?: string;
  projectOutcome?: string;
  featured?: boolean;
  confidential?: boolean;
  category: string;
  summary?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
