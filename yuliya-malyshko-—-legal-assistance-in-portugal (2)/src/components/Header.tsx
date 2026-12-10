import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { LANGUAGE_LABELS, type SiteTranslations } from '../data/translations';
import type { LanguageCode, SectionId } from '../types/site';
import { VALID_LANGUAGES, VALID_SECTIONS } from '../utils/validation';

interface HeaderProps {
  activeSection: SectionId;
  activeLanguage: LanguageCode;
  t: SiteTranslations;
  onSelectSection: (section: SectionId) => void;
  onSelectLanguage: (language: LanguageCode) => void;
}

interface HeaderTheme {
  bar: string;
  brandBox: string;
  brandText: string;
  navActive: string;
  navInactive: string;
  underline: string;
  controlBorder: string;
  controlText: string;
  dropdownBg: string;
  dropdownHover: string;
  drawerBg: string;
  drawerDivider: string;
}

const HEADER_THEMES: Record<SectionId, HeaderTheme> = {
  home: {
    bar: 'bg-[#322922] border-b border-transparent',
    brandBox: 'border-[#C9AE82]/40 text-[#C9AE82]',
    brandText: 'text-[#F5EFE8] hover:text-[#D8C0A2]',
    navActive: 'text-[#FFFFFF]',
    navInactive: 'text-[#D6CCC2] hover:text-[#FFFFFF]',
    underline: 'bg-[#C9AE82]',
    controlBorder: 'border-[#C9AE82]/35 hover:border-[#C9AE82]/70',
    controlText: 'text-[#F5EFE8]',
    dropdownBg: 'bg-[#322922] border-[#C9AE82]/30',
    dropdownHover: 'hover:bg-[#3E332B]',
    drawerBg: 'bg-[#322922] border-[#C9AE82]/20',
    drawerDivider: 'border-[#C9AE82]/15',
  },
  services: {
    bar: 'bg-[#D8CFC2] border-b border-[#C0B4A4]',
    brandBox: 'border-[#8D7B68]/55 text-[#5D4E40]',
    brandText: 'text-[#231C17] hover:text-[#5D4E40]',
    navActive: 'text-[#231C17]',
    navInactive: 'text-[#5A4F45] hover:text-[#231C17]',
    underline: 'bg-[#5D4E40]',
    controlBorder: 'border-[#8D7B68]/50 hover:border-[#5D4E40]',
    controlText: 'text-[#231C17]',
    dropdownBg: 'bg-[#E5DDD1] border-[#BCAE9D]',
    dropdownHover: 'hover:bg-[#D8CFC2]',
    drawerBg: 'bg-[#E1D8CB] border-[#C0B4A4]',
    drawerDivider: 'border-[#C0B4A4]/70',
  },
  reviews: {
    bar: 'bg-[#2A211B] border-b border-[#C2A484]/18',
    brandBox: 'border-[#C2A484]/40 text-[#C9AE8B]',
    brandText: 'text-[#F4EFE8] hover:text-[#D8C0A2]',
    navActive: 'text-[#F4EFE8]',
    navInactive: 'text-[#BFB3A6] hover:text-[#F4EFE8]',
    underline: 'bg-[#C9AE8B]',
    controlBorder: 'border-[#C2A484]/35 hover:border-[#C2A484]/65',
    controlText: 'text-[#EFE8DF]',
    dropdownBg: 'bg-[#241C17] border-[#C2A484]/30',
    dropdownHover: 'hover:bg-[#332820]',
    drawerBg: 'bg-[#241C17] border-[#C2A484]/18',
    drawerDivider: 'border-[#C2A484]/12',
  },
  contact: {
    bar: 'bg-[#1B1714] border-b border-[#C2A484]/16',
    brandBox: 'border-[#C2A484]/40 text-[#C9AE8B]',
    brandText: 'text-[#F4EFE8] hover:text-[#D8C0A2]',
    navActive: 'text-[#F4EFE8]',
    navInactive: 'text-[#B5A89C] hover:text-[#F4EFE8]',
    underline: 'bg-[#C9AE8B]',
    controlBorder: 'border-[#C2A484]/35 hover:border-[#C2A484]/65',
    controlText: 'text-[#EFE8DF]',
    dropdownBg: 'bg-[#161210] border-[#C2A484]/30',
    dropdownHover: 'hover:bg-[#241E1A]',
    drawerBg: 'bg-[#161210] border-[#C2A484]/16',
    drawerDivider: 'border-[#C2A484]/12',
  },
};

export function Header({
  activeSection,
  activeLanguage,
  t,
  onSelectSection,
  onSelectLanguage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const theme = HEADER_THEMES[activeSection];

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (section: SectionId) => {
    onSelectSection(section);
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
  };

  const handleLanguagePick = (code: LanguageCode) => {
    onSelectLanguage(code);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-300 ${theme.bar}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:gap-8">
        {/* Zone 1: Monogram + Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('home');
          }}
          className={`flex items-center gap-3 transition-colors whitespace-nowrap shrink-0 ${theme.brandText}`}
        >
          <span
            aria-hidden="true"
            className={`inline-flex h-9 w-9 items-center justify-center border font-serif text-sm tracking-[0.12em] transition-colors ${theme.brandBox}`}
          >
            YM
          </span>
          <span className="font-serif text-lg tracking-[0.04em] sm:text-[21px]">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Centered Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex lg:gap-11"
        >
          {VALID_SECTIONS.map((sectionId) => {
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive ? theme.navActive : theme.navInactive
                }`}
              >
                {t.nav[sectionId]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px transition-transform duration-200 origin-center ${theme.underline} ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Language Dropdown (+ Mobile Menu Toggle) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setLangMenuOpen(false);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? t.mobileMenuClose : t.mobileMenuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden cursor-pointer ${theme.controlBorder} ${theme.controlText}`}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-haspopup="menu"
              aria-expanded={langMenuOpen}
              aria-label={`${t.languageSelectorLabel}: ${LANGUAGE_LABELS[activeLanguage].full}`}
              className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs font-medium tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${theme.controlBorder} ${theme.controlText}`}
            >
              <span>{LANGUAGE_LABELS[activeLanguage].short}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label={t.languageSelectorLabel}
                className={`animate-drawer-enter absolute right-0 mt-2 w-40 border py-1 shadow-lg ${theme.dropdownBg}`}
              >
                {VALID_LANGUAGES.map((code) => {
                  const isSelected = activeLanguage === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      onClick={() => handleLanguagePick(code)}
                      className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${theme.controlText} ${theme.dropdownHover} ${
                        isSelected ? 'font-semibold' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span>{LANGUAGE_LABELS[code].full}</span>
                      <span className="text-[10px] tracking-[0.12em] opacity-65">
                        {LANGUAGE_LABELS[code].short}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Architectural champagne hairline divider on Home matching the editorial reference */}
      {activeSection === 'home' && (
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div aria-hidden="true" className="h-px w-full bg-[#C9AE82]/65" />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className={`animate-drawer-enter border-t px-5 py-5 md:hidden ${theme.drawerBg}`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {VALID_SECTIONS.map((sectionId) => {
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={sectionId}
                  href={`#${sectionId}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(sectionId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[46px] items-center justify-between border-b py-3 text-sm tracking-[0.06em] transition-colors ${theme.drawerDivider} ${
                    isActive ? `${theme.navActive} font-medium` : theme.navInactive
                  }`}
                >
                  <span>{t.nav[sectionId]}</span>
                  {isActive && <span aria-hidden="true">—</span>}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
