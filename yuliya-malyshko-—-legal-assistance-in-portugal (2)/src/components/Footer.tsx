import type { SiteTranslations } from '../data/translations';
import type { SectionId } from '../types/site';

interface FooterProps {
  t: SiteTranslations;
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

interface FooterTheme {
  wrapper: string;
  brandBox: string;
  brandTitle: string;
  brandSubtitle: string;
  muted: string;
  link: string;
}

const FOOTER_THEMES: Record<SectionId, FooterTheme> = {
  home: {
    wrapper: 'bg-[#F3EFEA] border-t border-[#DFD6CB]',
    brandBox: 'border-[#BCAE9D] text-[#7D664F]',
    brandTitle: 'text-[#231C17]',
    brandSubtitle: 'text-[#7C7064]',
    muted: 'text-[#7C7064]',
    link: 'text-[#5A4F45] hover:text-[#231C17]',
  },
  services: {
    wrapper: 'bg-[#D8CFC2] border-t border-[#C0B4A4]',
    brandBox: 'border-[#8D7B68]/55 text-[#5D4E40]',
    brandTitle: 'text-[#231C17]',
    brandSubtitle: 'text-[#615448]',
    muted: 'text-[#5F5246]',
    link: 'text-[#4B4138] hover:text-[#231C17]',
  },
  reviews: {
    wrapper: 'bg-[#2A211B] border-t border-[#C2A484]/18',
    brandBox: 'border-[#C2A484]/40 text-[#C9AE8B]',
    brandTitle: 'text-[#F4EFE8]',
    brandSubtitle: 'text-[#9E8F81]',
    muted: 'text-[#9E8F81]',
    link: 'text-[#C8BBB0] hover:text-[#F4EFE8]',
  },
  contact: {
    wrapper: 'bg-[#1B1714] border-t border-[#C2A484]/16',
    brandBox: 'border-[#C2A484]/40 text-[#C9AE8B]',
    brandTitle: 'text-[#F4EFE8]',
    brandSubtitle: 'text-[#8E8074]',
    muted: 'text-[#8E8074]',
    link: 'text-[#C8BBB0] hover:text-[#F4EFE8]',
  },
};

export function Footer({ t, activeSection, onSelectSection }: FooterProps) {
  const theme = FOOTER_THEMES[activeSection];

  return (
    <footer className={`mt-auto transition-colors duration-300 ${theme.wrapper}`}>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onSelectSection('home');
          }}
          className="flex items-center gap-3"
        >
          <span
            aria-hidden="true"
            className={`inline-flex h-9 w-9 items-center justify-center border font-serif text-sm tracking-[0.12em] ${theme.brandBox}`}
          >
            YM
          </span>
          <span className="flex flex-col leading-tight">
            <span className={`font-serif text-base tracking-[0.03em] ${theme.brandTitle}`}>
              {t.brandName}
            </span>
            <span className={`text-[10px] tracking-[0.14em] uppercase ${theme.brandSubtitle}`}>
              {t.brandSubtitle}
            </span>
          </span>
        </a>

        <p className={`text-xs ${theme.muted}`}>{t.footer.copyright}</p>

        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            onSelectSection('contact');
          }}
          className={`text-xs font-medium tracking-[0.06em] transition-colors ${theme.link}`}
        >
          {t.footer.contactLink}
        </a>
      </div>
    </footer>
  );
}
