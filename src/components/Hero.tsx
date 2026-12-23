
import { useEffect, useRef, useState } from 'react';
import { MapPin, Check, Copy } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE, UI_TEXT, t } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);

      setCopiedEmail(true);
      setCopyError(false);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCopiedEmail(false);
        timeoutRef.current = null;
      }, 2500);
    } catch {
      setCopiedEmail(false);
      setCopyError(true);
    }
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        <MapPin
          aria-hidden="true"
          className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400"
        />
        {t(PROFILE.location, lang)}
      </div>

      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
        {PROFILE.name}
      </h1>

      <p className="mt-3 text-lg font-medium text-sky-700 dark:text-sky-400 sm:text-2xl">
        {t(PROFILE.role, lang)}
      </p>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-400 sm:text-lg">
        {t(PROFILE.summary, lang)}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500 dark:hover:bg-slate-800"
        >
          <FaGithub aria-hidden="true" className="h-4 w-4" />
          GitHub
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500 dark:hover:bg-slate-800"
        >
          <FaLinkedin
            aria-hidden="true"
            className="h-4 w-4 text-sky-600 dark:text-sky-400"
          />
          LinkedIn
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={
            copiedEmail
              ? lang === 'es' ? 'Email copiado' : 'Email copied'
              : lang === 'es' ? `Copiar email ${PROFILE.email}` : `Copy email ${PROFILE.email}`
          }
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:border-sky-500 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:text-white"
        >
          {copiedEmail ? (
            <>
              <Check
                aria-hidden="true"
                className="h-4 w-4 text-emerald-500 dark:text-emerald-400"
              />
              {t(UI_TEXT.hero.copiedEmail, lang)}
            </>
          ) : (
            <>
              <Copy
                aria-hidden="true"
                className="h-4 w-4 text-slate-500 dark:text-slate-400"
              />
              {PROFILE.email}
            </>
          )}
        </button>

        <span className="sr-only" aria-live="polite" role="status">
          {copiedEmail
            ? t(UI_TEXT.hero.copiedEmail, lang)
            : copyError
              ? lang === 'es'
                ? 'No se pudo copiar el email. Podés copiarlo manualmente.'
                : 'Could not copy the email. You can copy it manually.'
              : ''}
        </span>
      </div>
    </section>
  );
}
