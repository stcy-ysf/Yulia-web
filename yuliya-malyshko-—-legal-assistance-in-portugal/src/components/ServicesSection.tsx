import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteTranslations } from '../data/translations';
import type { ServiceCategory } from '../types/site';
import { filterServicesByCategory } from '../utils/validation';

interface ServicesSectionProps {
  t: SiteTranslations;
  onInquireService: (serviceTitle: string) => void;
  onBookConsultation: () => void;
}

const CATEGORY_ORDER: readonly ServiceCategory[] = [
  'all',
  'residency',
  'tax',
  'business',
  'documents',
];

export function ServicesSection({
  t,
  onInquireService,
  onBookConsultation,
}: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const visibleServices = filterServicesByCategory(t.services.items, selectedCategory);

  return (
    <div className="bg-[#D8CFC2] text-[#231C17]">
      <section
        aria-labelledby="services-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
      >
        {/* Editorial Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="services-heading"
            className="font-serif text-[clamp(2.15rem,4.1vw,3.35rem)] leading-[1.12] font-normal text-[#231C17]"
          >
            {t.services.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.7] font-medium text-[#352C24] sm:text-base">
            {t.services.subtitle}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.75] text-[#574C42]">
            {t.services.intro}
          </p>
        </div>

        {/* Architectural Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.services.heading}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 border-y border-[#C2B6A6] py-4"
        >
          {CATEGORY_ORDER.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] border px-4 py-2 text-xs font-medium tracking-[0.09em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'border-[#231C17] bg-[#231C17] text-[#F5EFE8]'
                    : 'border-[#BCAE9D] bg-transparent text-[#4B4138] hover:border-[#6E5D4D] hover:text-[#231C17]'
                }`}
              >
                {t.services.categories[category]}
              </button>
            );
          })}
        </div>

        {/* 11-Section Architectural Practice Directory */}
        <div
          data-testid="services-grid"
          className="mt-10 space-y-6 lg:mt-12 lg:space-y-7"
        >
          {visibleServices.map((service) => {
            const isMultiItem = service.subItems.length > 1;

            return (
              <article
                key={service.id}
                className="animate-view-enter border border-[#C3B7A7] bg-[#E5DDD2]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Architectural Rail: Section Number, Title & Inquiry CTA */}
                  <div className="flex flex-col justify-between border-b border-[#CFC4B5] p-7 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-9">
                    <div>
                      <p className="font-serif text-[28px] leading-none font-normal text-[#826C57] tabular-nums">
                        {service.number}
                      </p>
                      <h2 className="mt-3 font-serif text-2xl leading-[1.2] font-normal text-[#231C17] sm:text-[26px]">
                        {service.title}
                      </h2>
                    </div>

                    <div className="mt-7 border-t border-[#CFC4B5] pt-5 lg:mt-10">
                      <button
                        type="button"
                        onClick={() => onInquireService(service.title)}
                        aria-label={`${t.services.inquireCta}: ${service.title}`}
                        className="group inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#231C17] uppercase transition-colors hover:text-[#6E5D4D] whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.services.inquireCta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Right Content Column: Sub-services Grid or Structured Checklist */}
                  <div className="p-7 sm:p-8 lg:col-span-8 lg:p-9">
                    {isMultiItem ? (
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
                        {service.subItems.map((sub) => (
                          <div
                            key={sub.title}
                            className="border-t border-[#CFC4B5] pt-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="font-serif text-xl leading-[1.25] font-normal text-[#231C17]">
                                {sub.title}
                              </h3>
                              {sub.tag && (
                                <span className="border border-[#B7A997] px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#5D4E40] uppercase whitespace-nowrap shrink-0">
                                  {sub.tag}
                                </span>
                              )}
                            </div>

                            {sub.description && (
                              <p className="mt-2.5 text-sm leading-[1.75] text-[#4C4239]">
                                {sub.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      service.subItems.map((sub) => (
                        <div key={sub.title}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="font-serif text-xl leading-[1.25] font-normal text-[#231C17] sm:text-[22px]">
                              {sub.title}
                            </h3>
                            {sub.tag && (
                              <span className="border border-[#B7A997] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#5D4E40] uppercase whitespace-nowrap shrink-0">
                                {sub.tag}
                              </span>
                            )}
                          </div>

                          {sub.description && (
                            <p className="mt-2.5 max-w-3xl text-sm leading-[1.75] text-[#4C4239]">
                              {sub.description}
                            </p>
                          )}

                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-[#CFC4B5] pt-5 text-sm leading-[1.65] text-[#443B32] sm:grid-cols-2">
                              {sub.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 bg-[#7D664F]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Consultation Prompt */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-[#C2B6A6] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl font-serif text-2xl text-[#231C17]">
            {t.services.bottomPrompt}
          </p>
          <button
            type="button"
            onClick={onBookConsultation}
            className="inline-flex min-h-[46px] items-center justify-center bg-[#231C17] px-8 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#F5EFE8] uppercase transition-colors hover:bg-[#3A2F27] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.services.bottomCta}
          </button>
        </div>
      </section>
    </div>
  );
}
