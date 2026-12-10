import type {
  ContactFormData,
  ContactFormErrors,
  LanguageCode,
  SectionId,
  ServiceCategory,
  ServiceItem,
} from '../types/site';

export const VALID_SECTIONS: readonly SectionId[] = [
  'home',
  'services',
  'reviews',
  'contact',
] as const;

export const VALID_LANGUAGES: readonly LanguageCode[] = [
  'en',
  'pt',
  'ru',
  'uk',
] as const;

export function parseSectionFromHash(hash: string): SectionId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((VALID_SECTIONS as readonly string[]).includes(cleaned)) {
    return cleaned as SectionId;
  }
  return 'home';
}

export function getNextCarouselIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) {
    return 0;
  }
  const delta = direction === 'next' ? 1 : -1;
  return (currentIndex + delta + total) % total;
}

export function filterServicesByCategory(
  services: readonly ServiceItem[],
  category: ServiceCategory
): ServiceItem[] {
  if (category === 'all') {
    return [...services];
  }
  return services.filter((service) => service.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ValidationMessages {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageTooShort: string;
}

export function validateContactForm(
  data: ContactFormData,
  messages: ValidationMessages
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = messages.nameRequired;
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = messages.emailInvalid;
  }

  const trimmedMessage = data.message.trim();
  if (!trimmedMessage) {
    errors.message = messages.messageRequired;
  } else if (trimmedMessage.length < 10) {
    errors.message = messages.messageTooShort;
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
