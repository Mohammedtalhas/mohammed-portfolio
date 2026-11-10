import React from 'react';
import { Download, ExternalLink, ShieldCheck, Terminal, Award, Laptop } from 'lucide-react';
import { TOOLKIT_CATEGORIES } from '../data/projectsData';

export const AboutAndExperience: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Key Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-900 aspect-square max-w-md mx-auto lg:max-w-none shadow-xl">
              <img
                src="/images/profile/talha.jpeg"
                alt="Mohammed Talha senior software engineer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="text-lg font-bold">Mohammed Talha</div>
                <div className="text-xs text-neutral-300 font-mono">
                  Senior Full-Stack & Mobile Engineer · Chennai, India (UTC +5:30)
                </div>
              </div>
            </div>

            {/* Client Trust Pillars */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Operating Principles
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">Strict IP & Security: </span>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Standard mutual NDAs, git repository ownership transferred directly to client.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Terminal className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">Direct Engineering: </span>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Daily asynchronous Loom demos, Slack/WhatsApp channels, and transparent git commits.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Laptop className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">Production Assurance: </span>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      30-day post-launch bug warranty included on all completed deliverables.
                    </span>
                  </div>
                </div>
              </div>

              {/* Profiles */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <a
                  href="https://github.com/Mohammedtalhas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-neutral-700 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors flex items-center gap-1"
                >
                  <span>github.com/Mohammedtalhas</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>

                <a
                  href="https://www.linkedin.com/in/mohammedtalha/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-neutral-700 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors flex items-center gap-1"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Prose, Track Record & Categorized Toolkit */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
                Background & Philosophy
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
                Crafting Reliable Software for Demanding Businesses
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  As an independent full-stack and mobile engineer, I bridge the gap between polished user experience and resilient backend architecture. Over the past 6+ years, I’ve navigated high-stakes environments—from multi-million dollar gold savings ecosystems with zero tolerance for accounting drift to fast-turnaround headless storefronts and enterprise fintech super-apps.
                </p>
                <p>
                  My mobile practice centers on Flutter and native iOS/Android bridges. I specialize in complex cross-platform setups: Single Sign-On (SSO) with Swift, biometric authorization, headless integrations with OpenCart and WooCommerce, and real-time WebSockets for high-frequency price feeds.
                </p>
                <p>
                  I treat every client project with end-to-end stewardship: from database schema design and API contracts to automated App Store submission and Linux/Docker cloud deployments.
                </p>
              </div>
            </div>

            {/* Categorized Production Toolkit */}
            <div className="space-y-4 pt-4">
              <div className="text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400">
                Verified Technical Toolkit
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLKIT_CATEGORIES.map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800/80 space-y-2.5"
                  >
                    <div className="text-xs font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{cat.name}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Timeline Highlights */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400">
                Key Career Milestones
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-neutral-900 dark:text-neutral-100">
                      Lead Mobile & Full-Stack Architect · Tamu Gold & Bullion
                    </div>
                    <div className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Engineered Android and Web digital gold trading wallet handling $12M+ annual volume.
                    </div>
                  </div>
                  <span className="font-mono text-neutral-400 shrink-0">2023 – 2024</span>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-neutral-900 dark:text-neutral-100">
                      FinTech Module Engineer · Aditya Birla Capital (ABCD SuperApp)
                    </div>
                    <div className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Contributed native iOS/Android bridge components, secure SSO, and high-concurrency UPI onboarding.
                    </div>
                  </div>
                  <span className="font-mono text-neutral-400 shrink-0">2022 – 2023</span>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-neutral-900 dark:text-neutral-100">
                      Independent Full-Stack Consultant · E-Commerce & NGO Ecosystems
                    </div>
                    <div className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Shipped custom Flutter and React solutions for luxury jewellers, sustainable retail (BeeBag), and fashion brands.
                    </div>
                  </div>
                  <span className="font-mono text-neutral-400 shrink-0">2020 – Present</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
