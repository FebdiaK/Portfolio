
import { useEffect, useId, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { PROFILE, UI_TEXT, t } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import type { Lang } from '../types/portfolio';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const mobileMenuId = useId();

  const navLinks = [
    { href: '#sobre-mi', label: t(UI_TEXT.nav.about, lang) },
    { href: '#proyectos', label: t(UI_TEXT.nav.projects, lang) },
    { href: '#stack', label: t(UI_TEXT.nav.stack, lang) },
    { href: '#educacion', label: t(UI_TEXT.nav.education, lang) },
    { href: '#contacto', label: t(UI_TEXT.nav.contact, lang) },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleChangeLang = (newLang: Lang) => {
    onChangeLang(newLang);
    closeMobileMenu();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#"
          onClick={closeMobileMenu}
          aria-label="Federico Benjamin Diaz - Inicio"
          className="font-mono text-lg font-bold tracking-tight text-sky-600 dark:text-sky-400"
        >
          &lt;FBD /&gt;
        </a>

        {/* Navegación Desktop */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}
          className="hidden gap-6 text-sm font-medium text-slate-700 dark:text-slate-400 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Selector ES / EN */}
          <div
            role="group"
            aria-label={lang === 'es' ? 'Seleccionar idioma' : 'Select language'}
            className="flex rounded-lg border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => handleChangeLang('es')}
              aria-pressed={lang === 'es'}
              aria-label="Español"
              className={`rounded-md px-2 py-1 transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-500 ${
                lang === 'es'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-700 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              ES
            </button>

            <button
              type="button"
              onClick={() => handleChangeLang('en')}
              aria-pressed={lang === 'en'}
              aria-label="English"
              className={`rounded-md px-2 py-1 transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-500 ${
                lang === 'en'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-700 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Toggle Dark / Light Mode */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? lang === 'es' ? 'Activar modo claro' : 'Enable light mode'
                : lang === 'es' ? 'Activar modo oscuro' : 'Enable dark mode'
            }
            className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <Sun aria-hidden="true" className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon aria-hidden="true" className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {/* Descargar CV */}
          <a
            href={PROFILE.cvFile}
            download
            className="rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-sm"
          >
            {t(UI_TEXT.nav.downloadCv, lang)}
          </a>

          {/* Botón hamburguesa Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? lang === 'es' ? 'Cerrar menú' : 'Close menu'
                : lang === 'es' ? 'Abrir menú' : 'Open menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            className="rounded-lg border border-transparent p-2 text-slate-700 transition hover:border-slate-300 hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {mobileMenuOpen && (
        <nav
          id={mobileMenuId}
          aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}
          className="border-t border-slate-300 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden"
        >
          <ul className="flex flex-col space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:hover:bg-slate-900 dark:hover:text-sky-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
