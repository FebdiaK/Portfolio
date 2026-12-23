
import { ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { Project, Lang } from '../types/portfolio';
import { UI_TEXT, t } from '../data/portfolioData';
import { ImageSlider } from './ImageSlider';

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

function getProjectImages(project: Project): string[] {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }

  return project.coverImage ? [project.coverImage] : [];
}

export function ProjectCard({
  project,
  lang,
  onSelectProject,
}: ProjectCardProps) {
  const images = getProjectImages(project);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:border-slate-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700">
      <div>
        <div className="p-3 pb-0">
          <ImageSlider
            images={images}
            alt={project.title}
            lang={lang}
            badge={project.category}
            enableZoom
            fit="cover"
            onImageClick={() => onSelectProject(project)}
          />
        </div>

        <div className="p-6 pb-4">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>{t(project.date, lang)}</span>
          </div>

          <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h3>

          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {t(project.subtitle, lang)}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-400">
            {t(project.shortDescription, lang)}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-6 mb-6 flex items-center justify-between border-t border-slate-300 pt-4 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={
            lang === 'es'
              ? `Ver arquitectura y detalles de ${project.title}`
              : `View architecture and details of ${project.title}`
          }
          className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-sky-700 transition hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {t(UI_TEXT.projectsSection.viewArchitecture, lang)}
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              lang === 'es'
                ? `Ver código de ${project.title} en GitHub`
                : `View ${project.title} source code on GitHub`
            }
            className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-slate-700 transition hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-slate-400 dark:hover:text-white"
          >
            <FaGithub aria-hidden="true" className="h-4 w-4" />
            {t(UI_TEXT.projectsSection.code, lang)}
          </a>
        )}
      </div>
    </article>
  );
}
