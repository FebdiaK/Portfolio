
import { useState, type FormEvent } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE, UI_TEXT, t } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface ContactSectionProps {
  lang: Lang;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export function ContactSection({ lang }: ContactSectionProps) {
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'sending') return;

    const form = e.currentTarget;

    if (!WEB3FORMS_KEY) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_KEY);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Form submission failed');
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer
      id="contacto"
      aria-labelledby="contact-heading"
      className="border-t border-slate-300 py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2
            id="contact-heading"
            className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
          >
            {t(UI_TEXT.contactSection.title, lang)}
          </h2>

          <p className="mt-2 text-sm text-slate-700 dark:text-slate-400">
            {t(UI_TEXT.contactSection.subtitle, lang)}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4 rounded-2xl border border-slate-300 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
        >
          {/* Configuración de Web3Forms */}
          <input
            type="hidden"
            name="subject"
            value="Nuevo mensaje desde tu portfolio"
          />

          <input
            type="hidden"
            name="from_name"
            value="Portfolio"
          />

          {/* Protección básica contra spam */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-300"
              >
                {t(UI_TEXT.contactSection.nameLabel, lang)}
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                maxLength={100}
                required
                placeholder={t(UI_TEXT.contactSection.namePlaceholder, lang)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-300"
              >
                {t(UI_TEXT.contactSection.emailLabel, lang)}
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                required
                placeholder={t(UI_TEXT.contactSection.emailPlaceholder, lang)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-slate-800 dark:text-slate-300"
            >
              {t(UI_TEXT.contactSection.messageLabel, lang)}
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows={5}
              minLength={10}
              maxLength={5000}
              required
              placeholder={t(UI_TEXT.contactSection.messagePlaceholder, lang)}
              className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:text-slate-400 dark:hover:text-sky-400"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              {PROFILE.email}
            </a>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950"
                  />
                  {t(UI_TEXT.contactSection.sendingBtn, lang)}
                </>
              ) : (
                <>
                  <Send aria-hidden="true" className="h-4 w-4" />
                  {t(UI_TEXT.contactSection.sendBtn, lang)}
                </>
              )}
            </button>
          </div>

          {/* Resultado del envío */}
          <div aria-live="polite" aria-atomic="true">
            {status === 'success' && (
              <p className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                {t(UI_TEXT.contactSection.sentSuccess, lang)}
              </p>
            )}

            {status === 'error' && (
              <p
                role="alert"
                className="flex items-center gap-2 text-xs font-medium text-rose-700 dark:text-rose-400"
              >
                <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                {t(UI_TEXT.contactSection.sentError, lang)}
              </p>
            )}
          </div>
        </form>
      </div>
    </footer>
  );
}
