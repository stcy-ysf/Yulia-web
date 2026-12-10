import { useEffect, useState, type FormEvent } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { SiteTranslations } from '../data/translations';
import type { ContactFormData, ContactFormErrors, LanguageCode } from '../types/site';
import { hasValidationErrors, validateContactForm } from '../utils/validation';
import { OfficeMapCard } from './OfficeMapCard';

interface ContactSectionProps {
  t: SiteTranslations;
  activeLanguage: LanguageCode;
  initialSubject: string;
}

export function ContactSection({
  t,
  activeLanguage,
  initialSubject,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: initialSubject || '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormData | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof ContactFormErrors];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData, t.contact.validation);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) {
      return;
    }
    setSubmittedRecord({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim() || t.contact.form.generalSubject,
      message: formData.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const phoneHref = `tel:${t.contact.phone.replace(/\s+/g, '')}`;
  const whatsappChatUrl = `https://wa.me/${t.contact.phone.replace(/[^\d]/g, '')}`;

  return (
    <div className="bg-[#1B1714] text-[#F4EFE8]">
      <section
        aria-labelledby="contact-heading"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
      >
        {/* Editorial Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#B89D7E] uppercase">
            {t.contact.kicker}
          </p>
          <h1
            id="contact-heading"
            className="mt-3.5 font-serif text-[clamp(2.4rem,4.4vw,3.5rem)] leading-[1.08] font-normal text-[#F5EFE8]"
          >
            {t.contact.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.75] text-[#C8BBB0] sm:text-[15px]">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Row 1: Office Information Card (Left) + Inquiry Form Card (Right) */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Adapted Architectural Office Information Card */}
          <aside
            aria-labelledby="office-info-heading"
            data-testid="office-info-card"
            className="flex flex-col justify-between border border-[#C2A484]/22 bg-[#221D19] p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <h2
                id="office-info-heading"
                className="font-serif text-2xl font-normal text-[#F5EFE8] sm:text-[28px]"
              >
                {t.contact.officeInfoHeading}
              </h2>

              <div className="mt-6 space-y-6 border-t border-[#C2A484]/16 pt-6">
                {/* Location in Portugal */}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C2A484]/25 bg-[#1B1714] text-[#C5A782]"
                  >
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5EFE8]">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#D2C6BA]">
                      {t.contact.locationLine1}
                    </p>
                    <p className="mt-0.5 text-xs italic leading-relaxed text-[#9E8F81]">
                      {t.contact.locationLine2}
                    </p>
                  </div>
                </div>

                {/* Direct Phone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C2A484]/25 bg-[#1B1714] text-[#C5A782]"
                  >
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5EFE8]">
                      {t.contact.phoneLabel}
                    </p>
                    <div className="mt-1 text-sm tabular-nums">
                      <a
                        href={phoneHref}
                        className="w-fit text-[#C5A782] underline decoration-[#C5A782]/50 underline-offset-4 transition-colors hover:text-[#E5CAA3] hover:decoration-[#E5CAA3]"
                      >
                        {t.contact.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contact Email */}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C2A484]/25 bg-[#1B1714] text-[#C5A782]"
                  >
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5EFE8]">
                      {t.contact.emailLabel}
                    </p>
                    <p className="mt-1 break-words text-[13px] sm:text-sm">
                      <a
                        href={`mailto:${t.contact.emailValue}`}
                        className="text-[#D2C6BA] transition-colors hover:text-[#C5A782]"
                      >
                        {t.contact.emailValue}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C2A484]/25 bg-[#1B1714] text-[#C5A782]"
                  >
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5EFE8]">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#D2C6BA] tabular-nums">
                      {t.contact.hoursValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Muted Editorial Forest-Green WhatsApp CTA adapted to the dark luxury palette */}
            <div className="mt-8 border-t border-[#C2A484]/16 pt-6">
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#5B8568]/45 bg-[#273E30] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F4EFE8] uppercase transition-colors duration-200 hover:border-[#73A382]/65 hover:bg-[#304C3B]"
              >
                <MessageCircle className="h-4 w-4 text-[#8BC49B]" aria-hidden="true" />
                <span>{t.contact.whatsappCta}</span>
              </a>
            </div>
          </aside>

          {/* Right Column: Matching Dark Architectural Inquiry Form Card */}
          <div className="flex flex-col border border-[#C2A484]/22 bg-[#221D19] p-7 sm:p-8 lg:col-span-7">
            {submittedRecord ? (
              <div
                role="status"
                data-testid="contact-confirmation"
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center border border-[#C2A484]/50 bg-[#C2A484]/12 text-[#D6BFA6]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h2 className="mt-6 font-serif text-3xl font-normal text-[#F5EFE8]">
                    {t.contact.form.successHeading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D7CCC0]">
                    {t.contact.form.successBody}
                  </p>

                  <div className="mt-7 space-y-2.5 border-t border-[#C2A484]/15 pt-5 text-sm text-[#B5A89C]">
                    <p>
                      <span className="text-[#8E8074]">{t.contact.form.name}: </span>
                      <span className="text-[#F5EFE8]">{submittedRecord.name}</span>
                    </p>
                    <p>
                      <span className="text-[#8E8074]">{t.contact.form.email}: </span>
                      <span className="text-[#F5EFE8]">{submittedRecord.email}</span>
                    </p>
                    <p>
                      <span className="text-[#8E8074]">
                        {t.contact.form.submittedSubjectLabel}:{' '}
                      </span>
                      <span className="text-[#F5EFE8]">{submittedRecord.subject}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#C2A484]/45 px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#D6BFA6] uppercase transition-colors hover:border-[#C2A484] hover:text-[#F5EFE8] cursor-pointer"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <h2 className="font-serif text-2xl font-normal text-[#F5EFE8] sm:text-[28px]">
                    {t.contact.formHeading}
                  </h2>

                  <div className="mt-6 space-y-5 border-t border-[#C2A484]/16 pt-6">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-xs font-medium text-[#B5A89C]"
                        >
                          {t.contact.form.name}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder={t.contact.form.namePlaceholder}
                          value={formData.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className={`w-full border bg-[#161310] px-4 py-3 text-sm text-[#F5EFE8] placeholder:text-[#6E6258] transition-colors focus:border-[#C5A782] focus:outline-none ${
                            errors.name ? 'border-[#D98272]' : 'border-[#C2A484]/25'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="error-name"
                            role="alert"
                            className="mt-1.5 text-xs text-[#E8A598]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-medium text-[#B5A89C]"
                        >
                          {t.contact.form.email}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder={t.contact.form.emailPlaceholder}
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className={`w-full border bg-[#161310] px-4 py-3 text-sm text-[#F5EFE8] placeholder:text-[#6E6258] transition-colors focus:border-[#C5A782] focus:outline-none ${
                            errors.email ? 'border-[#D98272]' : 'border-[#C2A484]/25'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1.5 text-xs text-[#E8A598]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-xs font-medium text-[#B5A89C]"
                      >
                        {t.contact.form.subject}
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder={t.contact.form.subjectPlaceholder}
                        value={formData.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        className="w-full border border-[#C2A484]/25 bg-[#161310] px-4 py-3 text-sm text-[#F5EFE8] placeholder:text-[#6E6258] transition-colors focus:border-[#C5A782] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-medium text-[#B5A89C]"
                      >
                        {t.contact.form.message}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder={t.contact.form.messagePlaceholder}
                        value={formData.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        className={`w-full resize-y border bg-[#161310] px-4 py-3 text-sm leading-relaxed text-[#F5EFE8] placeholder:text-[#6E6258] transition-colors focus:border-[#C5A782] focus:outline-none ${
                          errors.message ? 'border-[#D98272]' : 'border-[#C2A484]/25'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          role="alert"
                          className="mt-1.5 text-xs text-[#E8A598]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#C5A782] px-9 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#1B1714] uppercase transition-colors duration-200 hover:bg-[#D5BA97] whitespace-nowrap cursor-pointer"
                  >
                    {t.contact.form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Row 2: Full-Width Adapted Faro Office Interactive Google Map Card */}
        <div className="mt-7 lg:mt-8">
          <OfficeMapCard
            activeLanguage={activeLanguage}
            officeTitle={t.contact.mapOfficeTitle}
            officeSubtitle={t.contact.mapOfficeSubtitle}
            addressQuery={t.contact.locationLine1}
            viewOnGoogleMapsLabel={t.contact.viewOnGoogleMaps}
          />
        </div>
      </section>
    </div>
  );
}
