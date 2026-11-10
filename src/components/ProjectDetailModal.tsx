import React, { useEffect } from 'react';
import { X, ExternalLink, ArrowRight, ShieldCheck, CheckCircle2, Smartphone, Globe, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectForInquiry: (projectName: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectForInquiry,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/80 backdrop-blur-md overflow-y-auto"
    >
      {/* Click outside to dismiss backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-medium text-amber-600 dark:text-amber-400">
              Case Study #{project.id}
            </span>
            <span aria-hidden="true" className="text-neutral-400">·</span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {project.categoryLabel} ({project.year})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto px-6 py-8 space-y-8">
          {/* Title & Client Headline */}
          <div className="space-y-2">
            <h2
              id="modal-project-title"
              className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          {/* Hero Visual Mockup */}
          <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-950 aspect-[16/9] relative">
            <img
              src={project.heroImage}
              alt={`${project.title} platform showcase`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quantitative Impact Strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-4">
                Quantifiable Business Outcomes
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-50 font-mono-numbers">
                      {metric.value}
                    </div>
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      {metric.label}
                    </div>
                    {metric.description && (
                      <div className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                        {metric.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Case Study Breakdown: Challenge vs Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>The Engineering Challenge</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>The Technical Solution</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture & Tech Stack Tags */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
              <Layers className="w-4 h-4 text-neutral-500" />
              <span>Technology Architecture</span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono font-medium border border-neutral-200 dark:border-neutral-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Live External Links (If available) */}
          {(project.liveUrl || project.playStoreUrl || project.githubUrl) && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Visit Production Web</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              )}
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>View on Google Play</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div className="px-6 py-4 bg-neutral-50 dark:bg-neutral-900/80 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center sm:text-left">
            Need a similar architecture or mobile app for your business?
          </p>

          <button
            type="button"
            onClick={() => {
              onSelectForInquiry(project.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <span>Request Proposal Like This</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
