export type ServiceTarget = 'individual' | 'company';

export interface ValueProp {
  title: string;
  description: string;
  icon: string;
  color?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  target: ServiceTarget;
  features: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface PainPoint {
  title: string;
  description: string;
  icon: string;
}

export interface TimelineItem {
  year: string;
  events: string[];
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

export interface Notice {
  id: number;
  title: string;
  date: string;
  category: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  type: ServiceTarget;
  message: string;
  privacyAgreed: boolean;
}

export interface CompanyInfo {
  name: string;
  ceo: string;
  phone: string;
  fax: string;
  email: string;
  registration: string;
  license: string;
  address: string;
  slogan: string;
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
}
