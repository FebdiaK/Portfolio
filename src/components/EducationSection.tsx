
import { GraduationCap, Award, ExternalLink } from 'lucide-react';
import { EDUCATION, COURSES, UI_TEXT, t } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface EducationSectionProps {
  lang: Lang;
}

function isCurrentPeriod(periodText: string): boolean {
  const normalized = periodText.toLowerCase();

  return (
    normalized.includes('actualidad') ||
    normalized.includes('present')
  );
}

export function EducationSection({ lang }: EducationSectionProps) {
  return (
    <section
      id="educacion"
      aria-labelledby="education-heading"
      className="border-t border-slate-300 py-16 dark:border-slate-800/80"
    >
      <h2
        id="education-heading"
        className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
      >
        <GraduationCap
          aria-hidden="true"
          className="h-6 w-6 text-sky-600 dark:text-sky-400"
        />
        {t(UI_TEXT.educationSection.title, lang)}
      </h2>

      {/* Timeline de educación */}
      <div className="relative mt-10 ml-3 border-l-2 border-slate-300 pl-6 dark:border-slate-800 sm:ml-4 sm:pl-8">
        <div className="space-y-8">
          {EDUCATION.map((edu, index) => {
            const periodLabel = t(edu.period, lang);
            const active = isCurrentPeriod(periodLabel);
            const isLast = index === EDUCATION.length - 1;

            const displayedPeriod = active
              ? periodLabel.split(' - ')[0]
              : periodLabel;

            return (
              <div key={edu.degree.es} className="relative">
                {isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-5 -left-6.5 h-full w-1 bg-slate-200 dark:bg-slate-950 sm:-left-8.5"
                  />
                )}

                {/* Nodo del timeline */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-7.75 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-slate-200 dark:ring-slate-950 sm:-left-9.75 ${
                    active
                      ? 'bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.7)]'
                      : 'border-2 border-sky-500 bg-white dark:bg-slate-900'
                  }`}
                />

                {/* Tarjeta del hito */}
                <article className="group rounded-2xl border border-slate-300 bg-white p-6 shadow-sm transition hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/35 dark:hover:border-sky-500/40">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {t(edu.degree, lang)}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2">
                      {active && (
                        <span className="rounded-full bg-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                          {lang === 'es' ? 'En curso' : 'In progress'}
                        </span>
                      )}

                      <span className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-xs text-sky-700 dark:border-slate-800 dark:bg-slate-950 dark:text-sky-400">
                        {displayedPeriod}
                      </span>
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>

                  {edu.details && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-400">
                      {t(edu.details, lang)}
                    </p>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cursos y certificaciones */}
      {COURSES.length > 0 && (
        <div className="mt-14">
          <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <Award
              aria-hidden="true"
              className="h-5 w-5 text-sky-600 dark:text-sky-400"
            />
            {t(UI_TEXT.educationSection.coursesTitle, lang)}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COURSES.map((course) => (
              <div
                key={course.title.es}
                className="flex items-center justify-between rounded-xl border border-slate-300 bg-white p-4 shadow-sm transition hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/30"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {t(course.title, lang)}
                  </h4>

                  <p className="text-xs text-slate-700 dark:text-slate-400">
                    {course.issuer} · {course.date}
                  </p>
                </div>

                {course.credentialUrl && (
                  <a
                    href={course.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === 'es'
                        ? `Ver credencial de ${t(course.title, lang)}`
                        : `View ${t(course.title, lang)} credential`
                    }
                    className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-sky-400"
                  >
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
