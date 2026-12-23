import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import type { Project, Lang } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';

function PortfolioContent() {
  const [lang, setLang] = useState<Lang>('es');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-200 text-slate-800 transition-colors selection:bg-sky-500/30 dark:bg-slate-950 dark:text-slate-200">
      <Navbar lang={lang} onChangeLang={setLang} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero lang={lang} />

        <ProjectsSection
          lang={lang}
          onSelectProject={setActiveProject}
        />

        <SkillsSection lang={lang} />
        <EducationSection lang={lang} />
        <AboutSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <ProjectModal
        project={activeProject}
        lang={lang}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}

export default App;