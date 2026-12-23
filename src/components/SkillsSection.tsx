
import type { ReactNode } from 'react';
import { Layers, Cpu } from 'lucide-react';
import {
  SiDotnet,
  SiKotlin,
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiMongodb,
  SiApachecassandra,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
  SiPostman,
  SiSwagger,
} from 'react-icons/si';
import { DiMsqlServer } from 'react-icons/di';
import { TbBrandCSharp } from 'react-icons/tb';
import { SKILL_GROUPS, UI_TEXT, t } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface SkillsSectionProps {
  lang: Lang;
}

const TECH_ICONS: Record<string, ReactNode> = {
  'C#': <TbBrandCSharp className="h-5 w-5 text-purple-500" />,
  '.NET': <SiDotnet className="h-5 w-5 text-indigo-500" />,
  Kotlin: <SiKotlin className="h-5 w-5 text-violet-500" />,
  React: <SiReact className="h-5 w-5 text-sky-400" />,
  JavaScript: <SiJavascript className="h-5 w-5 text-yellow-400" />,
  'Node.js': <SiNodedotjs className="h-5 w-5 text-emerald-500" />,
  'Tailwind CSS': <SiTailwindcss className="h-5 w-5 text-cyan-400" />,
  'SQL Server': <DiMsqlServer className="h-5 w-5 text-red-500" />,
  PostgreSQL: <SiPostgresql className="h-5 w-5 text-sky-500" />,
  MySQL: <SiMysql className="h-5 w-5 text-blue-500" />,
  SQLite: <SiSqlite className="h-4 w-4 text-sky-500" />,
  MongoDB: <SiMongodb className="h-5 w-5 text-emerald-500" />,
  Cassandra: <SiApachecassandra className="h-5 w-5 text-sky-400" />,
  'Entity Framework Core': (
    <SiDotnet className="h-5 w-5 text-indigo-400" />
  ),
  Git: <SiGit className="h-5 w-5 text-orange-500" />,
  GitHub: <SiGithub className="h-5 w-5 text-slate-700 dark:text-slate-200" />,
  Docker: <SiDocker className="h-5 w-5 text-sky-500" />,
  Linux: <SiLinux className="h-5 w-5 text-amber-500" />,
  Postman: <SiPostman className="h-5 w-5 text-orange-500" />,
  Swagger: <SiSwagger className="h-5 w-5 text-emerald-400" />,
};

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section
      id="stack"
      aria-labelledby="skills-heading"
      className="border-t border-slate-300 py-16 dark:border-slate-800/80"
    >
      <h2
        id="skills-heading"
        className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
      >
        <Layers
          aria-hidden="true"
          className="h-6 w-6 text-sky-600 dark:text-sky-400"
        />
        {t(UI_TEXT.stackSection.title, lang)}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category.es}
            className="rounded-2xl border border-slate-300 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {t(group.category, lang)}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-xs transition hover:border-sky-500/60 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span aria-hidden="true">
                    {TECH_ICONS[skill] ?? (
                      <Cpu className="h-3.5 w-3.5 text-sky-500" />
                    )}
                  </span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
