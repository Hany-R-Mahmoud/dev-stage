import type { MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Language } from '../types';
import { DevStageLogoMark } from './DevStageLogoMark';

type NavbarProps = {
  language: Language;
  theme: 'dark' | 'light';
  onLanguageChange: (language: Language) => void;
  onToggleTheme: () => void;
  aboutHref?: string;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
};

const control = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-bold transition-colors hover:bg-[var(--bg-taupe)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#86651d] dark:focus-visible:outline-[#D4AF37]';

export function Navbar({ language, theme, onLanguageChange, onToggleTheme, aboutHref, onNavigate }: NavbarProps) {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const home = `/${language}/`;
  const themeLabel = isAr
    ? (isDark ? 'الوضع الفاتح' : 'الوضع الداكن')
    : (isDark ? 'Switch to light theme' : 'Switch to dark theme');

  return (
    <header className="sticky top-0 z-50 border-b border-[#1A1A1A]/15 bg-[color-mix(in_srgb,var(--bg-alabaster)_94%,transparent)] backdrop-blur-md dark:border-white/15">
      <nav aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
        className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2.5 sm:px-8 md:py-3 lg:px-16">
        {/* Logo & Brand Monogram */}
        <a href={home} id="home-link" onClick={event => onNavigate(event, home)}
          className="flex min-h-11 items-center gap-2 rounded-md text-start font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#86651d] dark:focus-visible:outline-[#D4AF37]"
          aria-label={isAr ? 'ديف ستيج، الصفحة الرئيسية' : 'Dev Stage home'}>
          <DevStageLogoMark className="h-9 w-9 shrink-0" />
          <span className="leading-tight">{isAr ? 'ديف ستيج' : 'Dev Stage'}</span>
        </a>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-3">
          {aboutHref && (
            <a href={aboutHref} id="open-about" onClick={event => onNavigate(event, aboutHref)} className={control}>
              {isAr ? 'عنّي' : 'About me'}
            </a>
          )}
          <button type="button" onClick={onToggleTheme} className={control} title={themeLabel} aria-label={themeLabel}>
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>

          {/* Language Toggle */}
          <button type="button" onClick={() => onLanguageChange(isAr ? 'en' : 'ar')} className={control}
            aria-label={isAr ? 'Switch to English' : 'التحويل للعربية'}>
            <span lang={isAr ? 'en' : 'ar'}>{isAr ? 'EN' : 'ع'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
