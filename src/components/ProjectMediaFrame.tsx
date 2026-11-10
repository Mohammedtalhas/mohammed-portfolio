import React from 'react';
import { Project } from '../types';
import { Lock, Smartphone, Monitor } from 'lucide-react';

interface ProjectMediaFrameProps {
  project: Project;
  imageSrc: string;
  altText: string;
  className?: string;
  isModalView?: boolean;
}

export const ProjectMediaFrame: React.FC<ProjectMediaFrameProps> = ({
  project,
  imageSrc,
  altText,
  className = '',
  isModalView = false,
}) => {
  // Determine if this project is predominantly a mobile application or web platform
  const isMobileChassis =
    project.category === 'mobile' ||
    project.id === 'abcd-aditya-birla' ||
    project.id === 'tamu-gold' ||
    project.id === 'sms-deen-jewellers' ||
    project.id === 'getbuzz' ||
    project.id === 'tnreacts' ||
    project.id === 'meena-jewellers';

  if (isMobileChassis && isModalView) {
    // In Modal View: render an authentic high-resolution mobile smartphone chassis
    return (
      <div className={`relative flex items-center justify-center py-4 bg-gradient-to-b from-neutral-900 to-neutral-950 rounded-2xl overflow-hidden border border-neutral-800 ${className}`}>
        {/* Ambient subtle glow behind device */}
        <div className="absolute w-72 h-72 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative w-full max-w-[340px] rounded-[2.5rem] p-3 bg-[#18181b] border-4 border-[#27272a] shadow-2xl ring-1 ring-white/10">
          {/* Dynamic Island / Top Camera Bezel */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20 flex items-center justify-end pr-2">
            <div className="w-2 h-2 rounded-full bg-[#1c1917] border border-neutral-700/60" />
          </div>

          {/* Screen Container */}
          <div className="relative rounded-[2rem] overflow-hidden bg-black aspect-[9/16] max-h-[480px]">
            {/* Native Mobile Status Bar Overlay */}
            <div className="absolute top-0 left-0 right-0 h-9 px-6 pt-1 flex items-center justify-between text-[11px] font-mono text-white/90 z-10 pointer-events-none bg-gradient-to-b from-black/60 to-transparent">
              <span>9:41</span>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span>5G</span>
                <span className="w-4 h-2 border border-white/80 rounded-xs inline-block relative after:content-[''] after:absolute after:inset-0.5 after:bg-white" />
              </div>
            </div>

            <img
              src={imageSrc}
              alt={altText}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />

            {/* Subtle Screen Glass Reflection Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
          </div>

          {/* Home indicator bar at bottom */}
          <div className="w-28 h-1 bg-neutral-600 rounded-full mx-auto mt-2 mb-0.5" />
        </div>
      </div>
    );
  }

  // Desktop / Web Browser Chassis (or Card preview in Projects list)
  return (
    <div
      className={`relative w-full overflow-hidden bg-neutral-950 rounded-xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex flex-col ${className}`}
    >
      {/* macOS-style Window Header Bar */}
      <div className="h-8 px-3.5 bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between shrink-0 select-none">
        {/* macOS Traffic Lights */}
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] border border-[#e0443e]/50 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] border border-[#dea123]/50 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] border border-[#1aab29]/50 inline-block" />
        </div>

        {/* Minimalist URL Address Pill */}
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-white dark:bg-neutral-950/80 border border-neutral-200 dark:border-neutral-800 text-[10px] font-mono text-neutral-500 dark:text-neutral-400 max-w-[220px] truncate">
          <Lock className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
          <span className="truncate">
            {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').split('/')[0] : `${project.id}.app`}
          </span>
        </div>

        {/* Platform Indicator Icon */}
        <div className="text-neutral-400 dark:text-neutral-500">
          {isMobileChassis ? <Smartphone className="w-3.5 h-3.5" /> : <Monitor className="w-3.5 h-3.5" />}
        </div>
      </div>

      {/* Screen Media Area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950 group/media">
        <img
          src={imageSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle bottom shadow vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        {/* Top Badges / Category Kicker */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs text-white pointer-events-none">
          <span className="font-mono text-[10px] font-medium bg-neutral-950/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
            {project.categoryLabel}
          </span>
          <span className="font-mono text-[10px] text-neutral-300 bg-neutral-950/70 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
            {project.year}
          </span>
        </div>

        {/* Prominent Lead Metric Overlay */}
        {project.metrics && project.metrics[0] && (
          <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-white pointer-events-none">
            <span className="text-[11px] text-neutral-300">{project.metrics[0].label}</span>
            <span className="font-mono font-bold text-amber-400 text-xs sm:text-sm">
              {project.metrics[0].value}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
