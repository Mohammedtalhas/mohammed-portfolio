import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Target } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/projectsData';

interface ServicesAndPackagesProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesAndPackages: React.FC<ServicesAndPackagesProps> = ({
  onSelectService,
}) => {
  return (
    <section id="services" className="py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
            Engagement Models & Delivery
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
            How We Can Partner Together
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Direct collaboration with a seasoned senior engineer. No agency bloat, no intermediate junior handoffs, and absolute accountability from design to deployment.
          </p>
        </div>

        {/* 3 Structured Engagement Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICE_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between p-8 rounded-2xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="space-y-6">
                {/* Editorial Index Header */}
                <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800/80">
                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                    0{idx + 1}. {pkg.focusArea}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{pkg.typicalTimeline}</span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
                    {pkg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Scope Deliverables */}
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">
                    Core Deliverables:
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                    {pkg.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800/80 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-neutral-800 dark:text-neutral-200 mb-1">
                    <Target className="w-3.5 h-3.5 text-amber-500" />
                    <span>Ideal Client Fit:</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-[11px]">
                    {pkg.idealFor}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => onSelectService(pkg.title)}
                  className="w-full py-3 px-4 text-xs font-bold text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-amber-400 hover:text-neutral-950 dark:hover:bg-amber-400 dark:hover:text-neutral-950 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs group-hover:bg-amber-400 group-hover:text-neutral-950"
                >
                  <span>Select & Discuss Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
