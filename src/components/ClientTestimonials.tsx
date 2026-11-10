import React from 'react';
import { Quote, Star, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/projectsData';

export const ClientTestimonials: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-100/50 dark:bg-[#070A0F] border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14 space-y-3">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
            Client Reputation & Proof
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
            Trusted by Founders & Enterprise Leaders
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Real outcomes from real production engagements. From high-frequency gold trading to headless e-commerce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between p-8 rounded-2xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800/80 shadow-sm relative group"
            >
              <div className="space-y-4">
                {/* 5-Star indicator & verified deliverable */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified Client</span>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-neutral-200 dark:text-neutral-800" />

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Project Context */}
              <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1">
                <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                  {item.author}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {item.role}, {item.company}
                </div>
                <div className="text-[11px] font-mono text-amber-600 dark:text-amber-400 pt-0.5">
                  Delivered: {item.verifiedDeliverable}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
