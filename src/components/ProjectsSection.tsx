import React, { useState, useMemo, useEffect } from 'react';
import { ArrowUpRight, Search, Sparkles, Filter } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { PROJECTS } from '../data/projectsData';
import { filterProjects } from '../utils/estimator';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  onSelectProjectForQuote: (projectName: string) => void;
  externalFilter?: string;
  onClearExternalFilter?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProjectForQuote,
  externalFilter,
  onClearExternalFilter,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState(externalFilter || '');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    if (externalFilter !== undefined) {
      setSearchQuery(externalFilter);
      if (externalFilter) {
        setSelectedCategory('all');
      }
    }
  }, [externalFilter]);

  const categories: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: 'All Projects' },
    { key: 'fintech', label: 'FinTech & Gold' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'ecommerce', label: 'E-Commerce' },
    { key: 'web', label: 'Web Platforms' },
    { key: 'ai', label: 'AI Cloud' },
  ];

  const filtered = useMemo(() => {
    return filterProjects(PROJECTS, selectedCategory, searchQuery);
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
              Verified Production Deployments
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
              Selected Works & Case Studies
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Battle-tested mobile applications, enterprise ledgers, and fast modern web systems. Every project built with rigorous security and client ROI.
            </p>
          </div>

          {/* Search Input for Tech & Keywords */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Flutter, Next.js, etc."
              aria-label="Filter projects by technology or client"
              className="w-full pl-10 pr-4 py-2 text-xs rounded-lg bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onClearExternalFilter?.();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (Functional segmented control buttons) */}
        <div className="flex items-center gap-1.5 p-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-xl max-w-full overflow-x-auto mb-10 scrollbar-none border border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-1.5 min-w-max">
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-sm font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Bento & Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-4 bg-neutral-100/50 dark:bg-neutral-900/40 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800">
            <Filter className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              No matching projects found
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              Try adjusting your search query or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-3.5 py-1.5 text-xs font-medium bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
            {filtered.map((project, idx) => {
              // Lead featured projects take 8 columns or 6 columns for dynamic editorial rhythm
              const isLead = project.featured && (idx === 0 || idx === 1);
              const colSpanClass = isLead ? 'lg:col-span-6' : 'lg:col-span-4';

              return (
                <div
                  key={project.id}
                  className={`${colSpanClass} flex flex-col justify-between rounded-2xl overflow-hidden bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 shadow-sm hover:shadow-xl group`}
                >
                  <div>
                    {/* Visual Media Showcase */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                      <img
                        src={project.heroImage}
                        alt={`${project.title} screenshot preview`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                      {/* Top Badges / Category Kicker (Unboxed clean text) */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-mono text-[11px] font-medium bg-neutral-950/70 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                          {project.categoryLabel}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-300">
                          {project.year}
                        </span>
                      </div>

                      {/* Prominent Lead Metric Overlay */}
                      {project.metrics && project.metrics[0] && (
                        <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between text-white">
                          <span className="text-xs text-neutral-300">
                            {project.metrics[0].label}
                          </span>
                          <span className="font-mono font-bold text-amber-400 text-sm">
                            {project.metrics[0].value}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="p-6 space-y-4">
                      {/* Project Title & Short Description */}
                      <div className="space-y-1.5">
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                          Client: {project.clientName}
                        </p>
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-3">
                          {project.shortDesc}
                        </p>
                      </div>

                      {/* Tech Stack Unboxed Row with dots */}
                      <div className="pt-2 flex flex-wrap items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <React.Fragment key={tech}>
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span>{tech}</span>
                          </React.Fragment>
                        ))}
                        {project.technologies.length > 4 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>+{project.technologies.length - 4} more</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="p-6 pt-0 mt-auto flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/80 pt-4">
                    <button
                      type="button"
                      aria-label={`Read case study for ${project.title}`}
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:text-amber-500 dark:hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      aria-label={`Inquire about similar scope for ${project.title}`}
                      onClick={() => onSelectProjectForQuote(project.title)}
                      className="text-[11px] text-neutral-500 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      Similar Scope?
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Modal Viewer */}
        <ProjectDetailModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
          onSelectForInquiry={onSelectProjectForQuote}
        />
      </div>
    </section>
  );
};
