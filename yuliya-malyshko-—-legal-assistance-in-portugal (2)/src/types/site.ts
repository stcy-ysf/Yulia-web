export type SectionId = 'home' | 'services' | 'reviews' | 'contact';

export type LanguageCode = 'en' | 'pt' | 'ru' | 'uk';

export type ServiceCategory =
  | 'all'
  | 'residency'
  | 'tax'
  | 'business'
  | 'documents';

export interface ServiceSubItem {
  title: string;
  tag?: string;
  description?: string;
  bullets?: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  subItems: ServiceSubItem[];
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  service: string;
  originalLanguage: string;
  initials: string;
}

export interface SpokenLanguageEntry {
  code: LanguageCode;
  name: string;
  nativeName: string;
  level: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
