import { ArrowUpRight, Check, ExternalLink, Github, Info, Play, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { type MouseEvent, useEffect, useMemo, useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { ProjectAnimation } from './ProjectAnimations';

const FILTER_OPTIONS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'security', label: 'Security' },
];

interface TiltProjectCardProps {
  project: ProjectItem;
  index: number;
  reduced: boolean;
  onSelect: (project: ProjectItem) => void;
}

function TiltProjectCard({ project, index, reduced, onSelect }: TiltProjectCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 24 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      layout
      initial={reduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 6) * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 950 }}
      className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 transition-all duration-200 hover:border-[#E50914]/60 hover:shadow-xl dark:border-white/10 dark:bg-[#1F1F1F] dark:hover:border-[#E50914]/70 dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.55)]"
    >
      <div>
        <ProjectAnimation projectId={project.id} />

        <div className="mt-5 flex items-baseline justify-between gap-2">
          <span className="font-mono text-xs font-semibold tabular-nums text-[#E50914]">
            {String(project.id).padStart(2, '0')}
          </span>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {project.tags.join(' · ')}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-zinc-200/80 pt-4 dark:border-white/10">
        <motion.button
          type="button"
          onClick={() => onSelect(project)}
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 dark:bg-white dark:text-zinc-950 dark:hover:bg-[#E50914] dark:hover:text-white"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>View Project</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900 whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-[#141414] dark:text-zinc-200 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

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
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-white/10 dark:bg-[#181818]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E50914]">
              Selected Engineering Catalog
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl text-balance dark:text-white"
            >
              Projects
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Eighteen practical builds spanning full-stack applications, computer vision, AI/ML
              classification, and security monitoring.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-white/10 dark:bg-[#141414]"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#E50914] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                index={index}
                reduced={prefersReducedMotion}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Netflix-style Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-[#181818]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E50914]">
                    Project {String(selectedProject.id).padStart(2, '0')} ·{' '}
                    {selectedProject.tags.join(' · ')}
                  </p>
                  <h3
                    id="modal-project-title"
                    className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] dark:border-white/15 dark:bg-[#242424] dark:text-zinc-300 dark:hover:bg-[#333333] dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectAnimation projectId={selectedProject.id} expanded />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-200">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-zinc-500 dark:text-zinc-400">
                  Key Features
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.disclaimer && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{selectedProject.disclaimer}</p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-white/10">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {selectedProject.repoUrl || selectedProject.liveUrl
                    ? 'External project links available.'
                    : 'Source repository link can be requested directly via the contact section.'}
                </p>

                <div className="flex items-center gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-[#242424]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#F40612]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Demo</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[40px] items-center rounded-md bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E50914] dark:bg-white dark:text-zinc-950 dark:hover:bg-[#E50914] dark:hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
