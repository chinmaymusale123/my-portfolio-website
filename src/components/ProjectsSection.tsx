import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'space', label: 'Space & Geospatial' },
  { id: 'robotics', label: 'Robotics & Telemetry' },
  { id: 'ai-web', label: 'AI & Web Platforms' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#2563EB]">03. Selected Projects</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Team engineering builds, hackathons, and competition robotics.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isWide = filter === 'all' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium text-slate-500">
                      <span className="font-[family-name:var(--font-mono)] text-slate-400 tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-slate-300">
                        ·
                      </span>
                      <span>{project.context}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect details for ${project.title}`}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <div className="mt-5">
                    <ProjectVisual type={project.visualType} compact={!isWide} />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-[family-name:var(--font-mono)] text-xs leading-relaxed text-slate-500">
                    {project.tech.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Lightbox / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#2563EB]">
                  <span>Project {selectedProject.index}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  <span>{selectedProject.context}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{selectedProject.role}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectVisual type={selectedProject.visualType} />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="text-sm font-semibold text-slate-900">Key Engineering Scope</h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="text-sm font-semibold text-slate-900">Technologies &amp; Hardware</h4>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-slate-600">
                  {selectedProject.tech.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
