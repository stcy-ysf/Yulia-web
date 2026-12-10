import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, ShieldCheck, Star } from 'lucide-react';
import type { SiteTranslations } from '../data/translations';
import { getNextCarouselIndex } from '../utils/validation';

interface ReviewsSectionProps {
  t: SiteTranslations;
}

export function ReviewsSection({ t }: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = t.reviews.items;
  const activeReview = reviews[activeIndex] ?? reviews[0];
  const paragraphs = activeReview.quote.split('\n\n');
  const isLongQuote = activeReview.quote.length > 260;

  const handleStep = (direction: 'prev' | 'next') => {
    setActiveIndex((current) => getNextCarouselIndex(current, reviews.length, direction));
  };

  return (
    <div className="flex min-h-[calc(100vh-11rem)] flex-col justify-center bg-[#2A211B] text-[#F4EFE8]">
      <section
        aria-labelledby="reviews-heading"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            handleStep('prev');
          } else if (event.key === 'ArrowRight') {
            handleStep('next');
          }
        }}
        className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14"
      >
        {/* Centered Header */}
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#B89D7E] uppercase">
            {t.reviews.kicker}
          </p>
          <h1
            id="reviews-heading"
            className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.12] font-normal text-[#F5EFE8]"
          >
            {t.reviews.heading}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#BFB3A6] sm:text-[15px]">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Left-Aligned Editorial Review Card adapted to the dark espresso palette */}
        <article className="mx-auto mt-9 max-w-4xl border border-[#C2A484]/24 bg-[#221B16] px-6 py-7 sm:px-12 sm:py-10">
          {/* Top Row: 5 Gold Stars + Subtle Outlined Quote Mark */}
          <div className="flex items-start justify-between gap-4">
            <div
              aria-label="5 out of 5 stars"
              className="flex items-center gap-1.5 pt-1"
            >
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  aria-hidden="true"
                  className="h-[18px] w-[18px] fill-[#D4A64A] text-[#D4A64A]"
                />
              ))}
            </div>

            <Quote
              aria-hidden="true"
              strokeWidth={1.35}
              className="h-9 w-9 shrink-0 text-[#C2A484]/25 sm:h-10 sm:w-10"
            />
          </div>

          {/* Animated Review Content */}
          <div key={activeReview.id} className="animate-view-enter">
            {/* Editorial Italic Serif Blockquote */}
            <blockquote
              data-testid="active-review-quote"
              className={
                isLongQuote
                  ? 'mt-5 space-y-3.5 font-serif text-[17px] leading-[1.7] font-normal italic text-[#EFE8DF] sm:text-[20px]'
                  : 'mt-6 space-y-4 font-serif text-[21px] leading-[1.6] font-normal italic text-[#EFE8DF] sm:text-[26px]'
              }
            >
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>
                  {idx === 0 ? '“' : ''}
                  {paragraph}
                  {idx === paragraphs.length - 1 ? '”' : ''}
                </p>
              ))}
            </blockquote>

            {/* Split Metadata Row separated by Hairline Divider */}
            <div className="mt-8 flex flex-col gap-4 border-t border-[#C2A484]/16 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <p
                    data-testid="active-review-author"
                    className="font-serif text-lg font-medium tracking-[0.01em] text-[#F5EFE8] sm:text-[20px]"
                  >
                    {activeReview.author}
                  </p>
                  <span className="inline-flex items-center gap-1.5 bg-[#2A3F32]/70 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.02em] text-[#98D1AC] border border-[#5B8E6D]/30">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t.reviews.verifiedBadge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#A99B8D] sm:text-[13px]">
                  {activeReview.role}
                  <span aria-hidden="true"> · </span>
                  {activeReview.location}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#C8AF94] uppercase">
                  {activeReview.service}
                </p>
                <p className="mt-1 text-xs text-[#9E8F81]">
                  {activeReview.originalLanguage}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Navigation Bar: Interactive Dot/Bar Progress Left + Prev/Next Right */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#C2A484]/16 pt-5">
            <div
              role="tablist"
              aria-label={t.reviews.heading}
              className="flex items-center gap-2"
            >
              {reviews.map((review, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${t.reviews.goToReviewLabel} ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className="group flex h-8 items-center px-0.5 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 transition-all duration-200 ${
                        isActive
                          ? 'w-8 bg-[#C2A484]'
                          : 'w-2 bg-[#C2A484]/28 group-hover:bg-[#C2A484]/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label={t.reviews.prevLabel}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C2A484]/28 bg-[#1C1612] text-[#D6BFA6] transition-colors hover:border-[#C2A484]/65 hover:text-[#F5EFE8] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label={t.reviews.nextLabel}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C2A484]/28 bg-[#1C1612] text-[#D6BFA6] transition-colors hover:border-[#C2A484]/65 hover:text-[#F5EFE8] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
