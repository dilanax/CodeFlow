import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { projectsConfig, type ProjectItem } from '../../config/projects.config';
import { AnimatedHeading } from '../ui/AnimatedHeading';

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const visibleProjects = projectsConfig.filter((p) => p.publiclyVerified);

  return (
    <section id="work" className="py-20 md:py-28 bg-white border-y border-[var(--border)]">
      <div className="container-studio">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--primary)]">
              [ 02 — PORTFOLIO ]
            </span>
            <AnimatedHeading
              as="h2"
              lines={['Selected Work.']}
              className="section-headline font-bold mt-3 text-[var(--text-primary)]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[var(--text-secondary)]">
            Ideas transformed into meaningful digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`group rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--background)] overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                idx % 2 === 1 ? 'md:mt-10' : ''
              }`}
            >
              <div
                className="aspect-[4/3] w-full p-6 flex flex-col justify-between relative overflow-hidden"
                style={{ backgroundColor: project.accentColor }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-contain bg-slate-100 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-slate-950/45" />
                <div className="relative z-10 flex items-center justify-between text-white/90 font-mono-tech text-xs">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <div className="relative z-10 text-white">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-mono-tech text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="bg-white rounded-[var(--radius-xl)] max-w-lg w-full p-7 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--primary)]">
              {selectedProject.category} • {selectedProject.year}
            </span>
            <h3
              id="project-modal-title"
              className="font-display text-3xl font-bold mt-2 text-[var(--text-primary)]"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {selectedProject.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[var(--background)] px-3 py-1 text-xs font-mono-tech"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] text-white px-6 py-3 text-sm font-semibold"
              >
                Build Something Similar
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
