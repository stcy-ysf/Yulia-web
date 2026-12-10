import { ArrowRight } from 'lucide-react';
import type { SiteTranslations } from '../data/translations';
import type { LanguageCode, SectionId } from '../types/site';
import { PortraitSilhouette } from './PortraitSilhouette';

interface HomeSectionProps {
  t: SiteTranslations;
  activeLanguage: LanguageCode;
  onNavigate: (section: SectionId) => void;
  onSelectLanguage: (language: LanguageCode) => void;
  onBookConsultation: () => void;
}

export function HomeSection({
  t,
  activeLanguage,
  onNavigate,
  onSelectLanguage,
  onBookConsultation,
}: HomeSectionProps) {
  return (
    <div>
      {/* Top Hero Band: Editorial Full-Height Portrait Composition */}
      <section
        aria-label="Introduction"
        className="relative overflow-hidden bg-[#322922] px-5 pt-2 text-[#FFFFFF] sm:px-8 sm:pt-3"
      >
        <div className="relative mx-auto flex max-w-6xl flex-col items-center">
          <PortraitSilhouette altText={t.hero.portraitAlt} />

          {/* Editorial Serif Headline & Champagne Button centered across upper blazer and forearms */}
          <div className="absolute inset-x-0 bottom-[8%] z-10 flex flex-col items-center px-4 text-center sm:bottom-[14%] lg:bottom-[15%]">
            <h1 className="max-w-5xl font-serif text-[clamp(1.6rem,4.1vw,3.85rem)] leading-[1.08] font-normal tracking-[0.06em] text-[#FFFFFF] uppercase drop-shadow-[0_4px_24px_rgba(12,8,6,0.5)]">
              <span className="block sm:whitespace-nowrap">{t.hero.sloganLine1}</span>
              <span className="block sm:whitespace-nowrap">{t.hero.sloganLine2}</span>
            </h1>

            <button
              type="button"
              onClick={onBookConsultation}
              className="mt-5 inline-flex min-h-[46px] items-center justify-center bg-[#C8AA7D] px-8 py-3 text-xs font-medium tracking-[0.14em] text-[#1B140E] uppercase shadow-[0_8px_24px_rgba(8,6,4,0.38)] transition-colors duration-200 hover:bg-[#D7BA8E] whitespace-nowrap cursor-pointer sm:mt-8 sm:min-h-[48px] sm:px-9 sm:py-3.5"
            >
              {t.hero.cta}
            </button>
          </div>
        </div>
      </section>

      {/* Lower Band: Warm Alabaster (#F3EFEA) Professional Background & 3 Equal Cards */}
      <section
        aria-labelledby="home-background-heading"
        className="bg-[#F3EFEA] px-5 py-16 text-[#231C17] sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8B7661] uppercase">
              {t.home.kicker}
            </p>
            <h2
              id="home-background-heading"
              className="mt-3.5 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#231C17]"
            >
              {t.home.title}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.7] text-[#6A5E53]">
              {t.home.subtitle}
            </p>
          </div>

          {/* Featured Full-Width Editorial "About Me" Panel */}
          <article className="mt-12 border border-[#E2D9CE] bg-[#FAF8F5] lg:mt-16">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Identity & Credentials Column */}
              <div className="flex flex-col justify-between border-b border-[#E6DDD3] p-7 sm:p-9 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9A846E] uppercase">
                    {t.home.aboutCard.kicker}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-[1.15] font-normal text-[#231C17] sm:text-[34px]">
                    {t.home.aboutCard.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#7A6E62]">
                    {t.home.aboutCard.role}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E6DDD3] pt-6 lg:mt-10">
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#231C17] tabular-nums">
                      {t.home.aboutCard.experienceValue}
                    </p>
                    <p className="mt-1 text-xs text-[#7C7064]">
                      {t.home.aboutCard.experienceLabel}
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#231C17] tabular-nums">
                      {t.home.aboutCard.filesValue}
                    </p>
                    <p className="mt-1 text-xs text-[#7C7064]">
                      {t.home.aboutCard.filesLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Narrative Column: 4 Structured Paragraphs in Editorial Reading Measure */}
              <div className="p-7 sm:p-9 lg:col-span-8 lg:p-10">
                <div className="max-w-3xl space-y-4">
                  {t.home.aboutCard.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? 'text-[15.5px] leading-[1.8] font-normal text-[#2B231D]'
                          : 'text-[14.5px] leading-[1.8] text-[#574C43]'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Balanced 2-Column Supporting Row: Our Approach & Communication */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:mt-7 lg:gap-7">
            {/* Card 1: Our Approach */}
            <article className="flex flex-col justify-between border border-[#E2D9CE] bg-[#FAF8F5] p-7 sm:p-8 lg:p-9">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9A846E] uppercase">
                  {t.home.approachCard.kicker}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-normal text-[#231C17]">
                  {t.home.approachCard.heading}
                </h3>
                <p className="mt-3.5 text-sm leading-[1.75] text-[#5F544A]">
                  {t.home.approachCard.body}
                </p>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="group inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#7D664F] transition-colors hover:text-[#231C17] whitespace-nowrap cursor-pointer"
                >
                  <span>{t.home.approachCard.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>

            {/* Card 2: Communication / Spoken Languages */}
            <article className="flex flex-col justify-between border border-[#E2D9CE] bg-[#FAF8F5] p-7 sm:p-8 lg:p-9">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9A846E] uppercase">
                  {t.home.languagesBox.kicker}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-normal text-[#231C17]">
                  {t.home.languagesBox.heading}
                </h3>
                <p className="mt-3.5 text-sm leading-[1.75] text-[#5F544A]">
                  {t.home.languagesBox.description}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-2.5">
                {t.home.languagesBox.items.map((lang) => {
                  const isCurrent = activeLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => onSelectLanguage(lang.code)}
                      aria-pressed={isCurrent}
                      className={`min-h-[42px] border px-3.5 py-2 text-center text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isCurrent
                          ? 'border-[#231C17] bg-[#231C17] text-[#FAF8F5]'
                          : 'border-[#DDD3C7] bg-[#F5F1EB] text-[#3E352E] hover:border-[#9A846E] hover:bg-[#EFE9E1]'
                      }`}
                    >
                      {lang.nativeName}
                    </button>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
