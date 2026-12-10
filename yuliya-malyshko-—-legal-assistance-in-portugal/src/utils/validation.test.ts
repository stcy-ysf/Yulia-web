import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VALID_LANGUAGES,
  VALID_SECTIONS,
  filterServicesByCategory,
  getNextCarouselIndex,
  hasValidationErrors,
  parseSectionFromHash,
  validateContactForm,
} from './validation';
import { TRANSLATIONS } from '../data/translations';

test('parseSectionFromHash resolves valid section hashes and falls back to home', () => {
  assert.equal(parseSectionFromHash('#home'), 'home');
  assert.equal(parseSectionFromHash('#services'), 'services');
  assert.equal(parseSectionFromHash('#/reviews'), 'reviews');
  assert.equal(parseSectionFromHash('#CONTACT'), 'contact');
  assert.equal(parseSectionFromHash('#unknown'), 'home');
  assert.equal(parseSectionFromHash(''), 'home');
});

test('getNextCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(getNextCarouselIndex(0, 4, 'next'), 1);
  assert.equal(getNextCarouselIndex(3, 4, 'next'), 0);
  assert.equal(getNextCarouselIndex(0, 4, 'prev'), 3);
  assert.equal(getNextCarouselIndex(2, 4, 'prev'), 1);
  assert.equal(getNextCarouselIndex(0, 0, 'next'), 0);
});

test('filterServicesByCategory returns all or matching services', () => {
  const allServices = TRANSLATIONS.pt.services.items;
  assert.equal(filterServicesByCategory(allServices, 'all').length, 11);

  const residency = filterServicesByCategory(allServices, 'residency');
  assert.equal(residency.length, 2);
  assert.ok(residency.every((item) => item.category === 'residency'));

  const tax = filterServicesByCategory(allServices, 'tax');
  assert.equal(tax.length, 4);
  assert.ok(tax.every((item) => item.category === 'tax'));

  const business = filterServicesByCategory(allServices, 'business');
  assert.equal(business.length, 3);
  assert.ok(business.every((item) => item.category === 'business'));

  const documents = filterServicesByCategory(allServices, 'documents');
  assert.equal(documents.length, 2);
  assert.ok(documents.every((item) => item.category === 'documents'));
});

test('validateContactForm rejects empty or malformed fields and passes valid input', () => {
  const messages = TRANSLATIONS.en.contact.validation;

  const emptyErrors = validateContactForm(
    { name: ' ', email: '', subject: '', message: '' },
    messages
  );
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.equal(emptyErrors.name, messages.nameRequired);
  assert.equal(emptyErrors.email, messages.emailRequired);
  assert.equal(emptyErrors.message, messages.messageRequired);

  const invalidEmailErrors = validateContactForm(
    {
      name: 'Ana Silva',
      email: 'not-an-email',
      subject: 'NIF Registration',
      message: 'Short',
    },
    messages
  );
  assert.equal(invalidEmailErrors.email, messages.emailInvalid);
  assert.equal(invalidEmailErrors.message, messages.messageTooShort);

  const validErrors = validateContactForm(
    {
      name: 'Ana Silva',
      email: 'ana.silva@example.com',
      subject: 'D7 Visa',
      message: 'Looking for D7 residency assistance in Faro this autumn.',
    },
    messages
  );
  assert.equal(hasValidationErrors(validErrors), false);
});

test('all four languages provide complete nav, services, reviews, and spoken language boxes', () => {
  for (const lang of VALID_LANGUAGES) {
    const t = TRANSLATIONS[lang];
    assert.ok(t.hero.sloganLine1.length > 3, `${lang} hero slogan missing`);
    for (const section of VALID_SECTIONS) {
      assert.ok(t.nav[section].length > 0, `${lang} nav.${section} missing`);
    }
    assert.equal(t.home.aboutCard.paragraphs.length, 4, `${lang} must include all 4 About Me paragraphs`);
    assert.ok(
      t.home.aboutCard.paragraphs.every((p) => p.trim().length > 40),
      `${lang} About Me paragraphs must be substantive`
    );
    assert.equal(t.home.languagesBox.items.length, 4, `${lang} must list all 4 spoken languages`);
    assert.equal(t.services.items.length, 11, `${lang} must list all 11 legal service sections`);
    assert.ok(
      t.services.items.every((item) => item.subItems.length > 0),
      `${lang} every service section must contain at least one sub-item`
    );
    assert.equal(t.reviews.items.length, 4, `${lang} must list 4 reviews`);
  }
});
