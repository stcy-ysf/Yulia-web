import { useCallback, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeSection } from './components/HomeSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TRANSLATIONS } from './data/translations';
import type { LanguageCode, SectionId } from './types/site';
import { parseSectionFromHash } from './utils/validation';

const PAGE_SHELL_THEMES: Record<SectionId, string> = {
  home: 'bg-[#322922] text-[#F5EFE8]',
  services: 'bg-[#D8CFC2] text-[#231C17]',
  reviews: 'bg-[#2A211B] text-[#F4EFE8]',
  contact: 'bg-[#1B1714] text-[#F4EFE8]',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    typeof window !== 'undefined' ? parseSectionFromHash(window.location.hash) : 'home'
  );
  const [activeLanguage, setActiveLanguage] = useState<LanguageCode>('en');
  const [contactSubject, setContactSubject] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const t = TRANSLATIONS[activeLanguage];

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
  }, [activeLanguage]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(parseSectionFromHash(window.location.hash));
    };
    const handleMapsQuota = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('gmp-quota-exceeded', handleMapsQuota);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('gmp-quota-exceeded', handleMapsQuota);
    };
  }, []);

  const navigateToSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    if (typeof window !== 'undefined') {
      const targetHash = `#${section}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBookConsultation = useCallback(() => {
    setContactSubject(TRANSLATIONS[activeLanguage].contact.form.generalSubject);
    navigateToSection('contact');
  }, [activeLanguage, navigateToSection]);

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setContactSubject(serviceTitle);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-300 ${PAGE_SHELL_THEMES[activeSection]}`}
    >
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        activeSection={activeSection}
        activeLanguage={activeLanguage}
        t={t}
        onSelectSection={navigateToSection}
        onSelectLanguage={setActiveLanguage}
      />

      <main className="flex-1" data-active-section={activeSection}>
        <div
          key={`${activeSection}-${activeLanguage}`}
          className="animate-view-enter"
        >
          {activeSection === 'home' && (
            <HomeSection
              t={t}
              activeLanguage={activeLanguage}
              onNavigate={navigateToSection}
              onSelectLanguage={setActiveLanguage}
              onBookConsultation={handleBookConsultation}
            />
          )}

          {activeSection === 'services' && (
            <ServicesSection
              t={t}
              onInquireService={handleInquireService}
              onBookConsultation={handleBookConsultation}
            />
          )}

          {activeSection === 'reviews' && <ReviewsSection t={t} />}

          {activeSection === 'contact' && (
            <ContactSection
              t={t}
              activeLanguage={activeLanguage}
              initialSubject={contactSubject}
            />
          )}
        </div>
      </main>

      <Footer
        t={t}
        activeSection={activeSection}
        onSelectSection={navigateToSection}
      />
    </div>
  );
}
