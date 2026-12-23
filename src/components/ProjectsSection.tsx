
import { useState } from 'react';
import { Code2, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS, UI_TEXT, t } from '../data/portfolioData';
import type { Project, ProjectCategory, Lang } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Full-Stack',
  'Mobile',
  'Backend',
  'Desktop',
];

export function ProjectsSection({
  lang,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Todos');

  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === 'Todos' || project.category === selectedCategory;

    const matchesFeatured =
      showAllProjects || selectedCategory !== 'Todos' || project.featured;

    return matchesCategory && matchesFeatured;
  });

  const hasHiddenProjects = PROJECTS.some((project) => !project.featured);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="border-t border-slate-300 py-16 dark:border-slate-800/80"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="projects-heading"
            className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
          >
            <Code2
              aria-hidden="true"
              className="h-6 w-6 text-sky-600 dark:text-sky-400"
            />
            {showAllProjects
              ? t(UI_TEXT.projectsSection.allTitle, lang)
              : t(UI_TEXT.projectsSection.featuredTitle, lang)}
          </h2>

          <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
            {showAllProjects
              ? t(UI_TEXT.projectsSection.allSubtitle, lang)
              : t(UI_TEXT.projectsSection.featuredSubtitle, lang)}
          </p>
        </div>

        <div
          role="group"
          aria-label={
            lang === 'es' ? 'Filtrar proyectos' : 'Filter projects'
          }
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-sm ${
                selectedCategory === category
                  ? 'border-sky-500 bg-sky-500 text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-transparent dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {t(UI_TEXT.projectsSection.categories[category], lang)}
            </button>
          ))}
        </div>
      </div>

      <div
        id="projects-grid"
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            lang={lang}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>

      {hasHiddenProjects && selectedCategory === 'Todos' && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllProjects((prev) => !prev)}
            aria-expanded={showAllProjects}
            aria-controls="projects-grid"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-sky-500 hover:bg-slate-100 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-sky-400"
          >
            {showAllProjects ? (
              <>
                {lang === 'es' ? 'Ver solo destacados' : 'Show featured only'}
                <ChevronUp aria-hidden="true" className="h-4 w-4" />
              </>
            ) : (
              <>
                {t(UI_TEXT.projectsSection.viewAll, lang)}
                <ChevronDown aria-hidden="true" className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
