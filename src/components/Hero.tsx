import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Smartphone, Code2 } from 'lucide-react';

interface HeroProps {
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Subtle radial ambient gradient in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent blur-3xl opacity-70"
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Split Screen 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Typographic Hierarchy & Client Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Unboxed clean kicker with pulse badge and typographic separator */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available For New Projects · Q1/Q2 Engagements
              </span>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">·</span>
              <span className="uppercase tracking-wider">Flutter & Mobile</span>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">·</span>
              <span className="uppercase tracking-wider">FinTech & Web</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.1] text-balance">
              Architecting High-Yield{' '}
              <span className="underline decoration-amber-400/80 decoration-4 underline-offset-4 font-serif-editorial italic font-normal text-amber-500 dark:text-amber-300">
                Mobile & Web Systems
              </span>{' '}
              That Scale.
            </h1>

            {/* Subtitle / Lead Copy */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              I help ambitious founders, luxury retail houses, and enterprise fintechs engineer production-grade
              cross-platform mobile applications in <strong className="text-neutral-900 dark:text-neutral-100 font-semibold">Flutter</strong> and resilient full-stack platforms. Proven across 20M+ active users and $12M+ in real transaction volume.
            </p>

            {/* Client Confidence Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>UPI, UPI Lite & Regulated FinTech Modules</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>100% App Store & Play Store Approval Track Record</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>60fps Flutter (Cubit / GetX) & Native Bridges</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Complete Code Ownership & Zero Vendor Lock-in</span>
              </div>
            </div>

            {/* Action Zone */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Book a Discovery Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 bg-white dark:bg-neutral-800/80 hover:bg-neutral-100 dark:hover:bg-neutral-700/80 border border-neutral-300 dark:border-neutral-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Estimate My Project Scope</span>
              </button>

              <a
                href="/assets/aistudio/Mohammed_Talha_Resume_Flutter_Mobile_Developer.docx_d1939ef1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white bg-neutral-100 dark:bg-neutral-900/60 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Showcase Container */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-900/50 shadow-2xl group">
              <img
                src="/images/hero/hero-workspace.jpg"
                alt="Mohammed Talha developer engineering studio setup"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = '/images/profile/talha.jpeg';
                }}
                className="w-full h-full object-cover min-h-[380px] lg:min-h-[460px] group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

              {/* Floating Verified Engineer Badge in Top Left */}
              <div className="absolute top-4 left-4 p-2.5 pr-4 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-neutral-800/80 flex items-center gap-2.5 shadow-lg">
                <img
                  src="/images/profile/talha.jpeg"
                  alt="Mohammed Talha"
                  className="w-9 h-9 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    <span>Mohammed Talha</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="text-[10px] text-amber-400 font-mono">Lead Flutter Engineer</div>
                </div>
              </div>

              {/* Verified delivery badge in bottom overlay */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-neutral-100 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800 mb-2">
                  <span className="font-semibold text-amber-400">Featured Deployment</span>
                  <span className="font-mono text-neutral-400">Live in Malaysia</span>
                </div>
                <p className="text-neutral-300 text-xs leading-relaxed">
                  Tamu Gold — 916/999 Digital Bullion Trading Platform. High-concurrency Laravel & Flutter ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Metrics Row (Placed below hero split as instructed by guidelines) */}
        <div className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 font-mono-numbers">
                20M+
              </div>
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Active Users (ABCD SuperApp)
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 font-mono-numbers">
                $12M+
              </div>
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Annual Gold & FinTech Volume
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 font-mono-numbers">
                5+ Yrs
              </div>
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Flutter & Cloud Engineering
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 font-mono-numbers">
                99.98%
              </div>
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Ledger & System Reliability
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
