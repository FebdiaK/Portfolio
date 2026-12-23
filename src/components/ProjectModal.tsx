
import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { Project, Lang } from '../types/portfolio';
import { UI_TEXT, t } from '../data/portfolioData';
import { ImageSlider } from './ImageSlider';

interface ProjectModalProps {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

function getProjectImages(project: Project): string[] {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }

  return project.coverImage ? [project.coverImage] : [];
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  const isOpen = project !== null;

  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocusedElement = document.activeElement as HTMLElement | null;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]',
      );

      const visibleElements = Array.from(focusableElements ?? []).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          element.getAttribute('aria-hidden') !== 'true',
      );

      if (visibleElements.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = visibleElements[0];
      const lastElement = visibleElements[visibleElements.length - 1];
      const activeElement = document.activeElement;
      const focusIsOutside = !dialogRef.current?.contains(activeElement);

      if (event.shiftKey && (activeElement === firstElement || focusIsOutside)) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement || focusIsOutside)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocusedElement?.focus();
    };
  }, [isOpen]);

  if (!project) return null;

  const images = getProjectImages(project);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-subtitle"
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-300 bg-white p-6 shadow-2xl outline-none dark:border-slate-700 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {project.category} · {t(project.date, lang)}
            </span>

            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>

            <p
              id="project-modal-subtitle"
              className="text-sm text-slate-600 dark:text-slate-400"
            >
              {t(project.subtitle, lang)}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'es' ? 'Cerrar ventana' : 'Close dialog'}
            className="rounded-lg border border-transparent p-1.5 text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {images.length > 0 && (
          <div className="mt-5">
            <ImageSlider
              images={images}
              alt={project.title}
              lang={lang}
              fit="contain"
              showThumbnails
            />
          </div>
        )}

        <div className="mt-5">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t(UI_TEXT.modal.archTitle, lang)}:
          </h4>

          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {project.architectureDetails[lang].map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-300 pt-4 dark:border-slate-800">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(UI_TEXT.modal.repoBtn, lang)}: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-transparent dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4" />
              {t(UI_TEXT.modal.repoBtn, lang)}
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(UI_TEXT.modal.demoBtn, lang)}: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              {t(UI_TEXT.modal.demoBtn, lang)}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
