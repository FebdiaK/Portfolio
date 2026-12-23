
import {
  UserCheck,
  Search,
  Layers,
  Code2,
} from 'lucide-react';

import { ABOUT_ME, t } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface AboutSectionProps {
  lang: Lang;
}

const WORKFLOW = {
  es: [
    {
      icon: Search,
      number: '01',
      title: 'Comprender',
      description:
        'Analizar el problema, identificar necesidades y modelar el dominio.',
    },
    {
      icon: Layers,
      number: '02',
      title: 'Diseñar',
      description:
        'Definir la arquitectura, organizar responsabilidades y planificar la solución.',
    },
    {
      icon: Code2,
      number: '03',
      title: 'Desarrollar y validar',
      description:
        'Implementar, probar e iterar, utilizando IA como herramienta y validando sus resultados.',
    },
  ],
  en: [
    {
      icon: Search,
      number: '01',
      title: 'Understand',
      description:
        'Analyze the problem, identify needs, and model the domain.',
    },
    {
      icon: Layers,
      number: '02',
      title: 'Design',
      description:
        'Define the architecture, organize responsibilities, and plan the solution.',
    },
    {
      icon: Code2,
      number: '03',
      title: 'Develop and Validate',
      description:
        'Implement, test, and iterate, using AI as a tool while validating its outputs.',
    },
  ],
};

export function AboutSection({ lang }: AboutSectionProps) {
  const workflow = WORKFLOW[lang];

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="border-t border-slate-300 py-16 dark:border-slate-800/80"
    >
      <h2
        id="about-heading"
        className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
      >
        <UserCheck
          aria-hidden="true"
          className="h-6 w-6 text-sky-600 dark:text-sky-400"
        />
        {t(ABOUT_ME.heading, lang)}
      </h2>

      {/* Presentación y métricas */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 border-l-2 border-sky-500/60 pl-4 text-base leading-relaxed lg:col-span-7">
          {ABOUT_ME.paragraphs[lang].map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'font-medium text-slate-900 dark:text-white'
                  : 'text-slate-700 dark:text-slate-400'
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Datos destacados */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {ABOUT_ME.metrics.map((metric, idx) => (
            <div
              key={`${metric.value}-${idx}`}
              className={`rounded-2xl border p-5 shadow-sm transition hover:shadow-md ${
                idx === 0
                  ? 'border-sky-500/40 bg-sky-50 dark:border-sky-500/30 dark:bg-sky-500/10'
                  : 'border-slate-300 bg-white hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/40'
              } ${idx === 2 ? 'col-span-2' : ''}`}
            >
              <div className="font-mono text-2xl font-extrabold tracking-tight text-sky-700 dark:text-sky-400 sm:text-3xl">
                {metric.value}
              </div>

              <p className="mt-1.5 text-xs font-medium leading-snug text-slate-700 dark:text-slate-400">
                {t(metric.label, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Flujo de trabajo */}
      <div className="mt-12">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {lang === 'es' ? 'Mi enfoque de desarrollo' : 'My Development Approach'}
        </h3>

        <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
          {lang === 'es'
            ? 'Un proceso orientado a construir soluciones con criterio de ingeniería.'
            : 'An engineering-driven process for building thoughtful solutions.'}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {workflow.map(({ icon: Icon, number, title, description }) => (
            <article
              key={number}
              className="relative rounded-2xl border border-slate-300 bg-white p-5 shadow-sm transition hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/30 dark:hover:border-sky-500/40"
            >
              <div className="flex items-center justify-between">
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 text-sky-600 dark:text-sky-400"
                />

                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-600">
                  {number}
                </span>
              </div>

              <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                {title}
              </h4>

              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-400">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
