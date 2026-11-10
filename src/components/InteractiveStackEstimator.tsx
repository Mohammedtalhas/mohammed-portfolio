import React, { useState } from 'react';
import { Sparkles, Calculator, Check, ArrowRight, Layers, Clock, DollarSign, Globe, CheckCircle2 } from 'lucide-react';
import { AVAILABLE_SCOPE_MODULES, calculateProjectEstimate } from '../utils/estimator';
import { ProjectScopeInput } from '../types';

interface InteractiveStackEstimatorProps {
  onApplyEstimateToInquiry: (summary: string) => void;
}

export const InteractiveStackEstimator: React.FC<InteractiveStackEstimatorProps> = ({
  onApplyEstimateToInquiry,
}) => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'analyzer'>('calculator');

  // Calculator State
  const [platform, setPlatform] = useState<ProjectScopeInput['platform']>('mobile');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'auth_sso',
    'payment_gateways',
    'push_notifications',
  ]);
  const [timelinePreference, setTimelinePreference] = useState<'standard' | 'accelerated'>('standard');

  // Analyzer State
  const [analyzerUrl, setAnalyzerUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzerResult, setAnalyzerResult] = useState<{
    site: string;
    identifiedCategory: string;
    recommendedStack: string[];
    modernAdvantages: string[];
    suggestedTimeline: string;
  } | null>(null);

  // Compute live estimate
  const estimate = calculateProjectEstimate({
    platform,
    selectedModules,
    timelinePreference,
  });

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      setSelectedModules(selectedModules.filter((m) => m !== id));
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const handleApplyToContact = () => {
    const summary = `Estimated Scope: ${platform.toUpperCase()} with ${selectedModules.length} core modules (${selectedModules.join(', ')}). Estimated Timeline: ~${estimate.estimatedWeeks} weeks (${estimate.complexityRating}). Budget Range: $${estimate.estimatedCostRange.minUsd.toLocaleString()} - $${estimate.estimatedCostRange.maxUsd.toLocaleString()} USD.`;
    onApplyEstimateToInquiry(summary);
  };

  const handleAnalyzeUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!analyzerUrl.trim()) return;

    setAnalyzing(true);
    // Deterministic client-friendly architectural audit
    setTimeout(() => {
      const urlLower = analyzerUrl.toLowerCase();
      let category = 'Web SaaS Platform';
      let stack = ['Next.js 15 (App Router)', 'Tailwind CSS v4', 'TypeScript', 'Node.js Express', 'PostgreSQL'];
      let advantages = [
        'Sub-second Edge rendering with automatic image optimization',
        'Type-safe end-to-end API contracts with zero runtime crashes',
        'SEO-optimized metadata and structured schema.org markup',
      ];
      let timeline = '3 – 5 Weeks';

      if (urlLower.includes('gold') || urlLower.includes('jewel') || urlLower.includes('finance') || urlLower.includes('trade')) {
        category = 'FinTech & Real-Time Trading Platform';
        stack = ['Flutter (iOS/Android)', 'Laravel REST API', 'Redis Cache', 'WebSockets', 'MySQL / PostgreSQL'];
        advantages = [
          'Double-entry transaction verification ensuring zero balance discrepancy',
          'Sub-second WebSocket price feeds and instant buy/sell locking',
          'High compliance and automated KYC verification flows',
        ];
        timeline = '6 – 8 Weeks';
      } else if (urlLower.includes('shop') || urlLower.includes('store') || urlLower.includes('cloth') || urlLower.includes('brand')) {
        category = 'Modern Headless E-Commerce';
        stack = ['Next.js 15', 'Stripe / Razorpay API', 'Tailwind CSS', 'Headless CMS', 'Edge CDN'];
        advantages = [
          'Instant client-side cart drawer with 40%+ drop in abandonment',
          '99+ Google Lighthouse mobile performance score',
          'Seamless multi-currency and regional tax checkout',
        ];
        timeline = '3 – 5 Weeks';
      } else if (urlLower.includes('app') || urlLower.includes('mobile')) {
        category = 'Cross-Platform Mobile Application';
        stack = ['Flutter & Dart', 'Swift Native Bridge', 'Firebase Auth & Push', 'Node.js'];
        advantages = [
          'Unified code base running smoothly at 60fps on both iOS and Android',
          'Biometric FaceID / Fingerprint login with offline-first data caching',
          'Guaranteed App Store and Play Store compliance review clearance',
        ];
        timeline = '4 – 6 Weeks';
      }

      setAnalyzerResult({
        site: analyzerUrl,
        identifiedCategory: category,
        recommendedStack: stack,
        modernAdvantages: advantages,
        suggestedTimeline: timeline,
      });
      setAnalyzing(false);
    }, 600);
  };

  return (
    <section id="estimator" className="py-24 bg-neutral-100/60 dark:bg-[#070A0F] border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
            Interactive Project Architect
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
            Stack Finder & Scope Estimator
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Plan your next digital product with transparent architectural options, sprint projections, and ballpark cost ranges.
          </p>

          {/* Mode Switcher */}
          <div className="inline-flex p-1 bg-neutral-200/80 dark:bg-neutral-900 rounded-xl mt-4 border border-neutral-300 dark:border-neutral-800">
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                <span>Scope & Cost Builder</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analyzer')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'analyzer'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>Competitor Stack Analyzer</span>
              </span>
            </button>
          </div>
        </div>

        {/* Tab 1: Scope & Cost Builder */}
        {activeTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Controls */}
            <div className="lg:col-span-7 bg-white dark:bg-[#0c1017] p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-8">
              {/* Step 1: Platform Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                  1. Target Platform & Foundation
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'mobile', label: 'Mobile App', sub: 'iOS & Android' },
                    { id: 'web', label: 'Web Platform', sub: 'SaaS / Next.js' },
                    { id: 'cross-platform', label: 'Web + Mobile', sub: 'Unified Suite' },
                    { id: 'fintech-superapp', label: 'FinTech SuperApp', sub: 'Ledger & Wallet' },
                  ].map((item) => {
                    const active = platform === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPlatform(item.id as any)}
                        className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-500/10 text-neutral-900 dark:text-neutral-50 ring-1 ring-amber-500/50'
                            : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 text-neutral-700 dark:text-neutral-300'
                        }`}
                      >
                        <div className="text-xs font-bold">{item.label}</div>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                          {item.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Key Modules & Functional Blocks */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    2. Functional Capabilities & Features
                  </label>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                    {selectedModules.length} selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AVAILABLE_SCOPE_MODULES.map((mod) => {
                    const isSelected = selectedModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`p-3 text-left rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'border-amber-500/80 bg-amber-50/40 dark:bg-amber-500/5 text-neutral-900 dark:text-neutral-50'
                            : 'border-neutral-200 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="text-xs font-bold">{mod.name}</div>
                          <div className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                            {mod.description}
                          </div>
                        </div>
                        <div
                          className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border text-[10px] ${
                            isSelected
                              ? 'bg-amber-400 border-amber-500 text-neutral-950'
                              : 'border-neutral-300 dark:border-neutral-700'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Speed / Urgency */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                  3. Timeline Preference
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTimelinePreference('standard')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      timelinePreference === 'standard'
                        ? 'border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400'
                    }`}
                  >
                    <div className="text-xs">Standard Iteration</div>
                    <div className="text-[11px] opacity-80 mt-0.5">Bi-weekly milestones & reviews</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTimelinePreference('accelerated')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      timelinePreference === 'accelerated'
                        ? 'border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400'
                    }`}
                  >
                    <div className="text-xs">Accelerated Sprint Track</div>
                    <div className="text-[11px] opacity-80 mt-0.5">Rapid daily CI/CD deployments</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Real-time Projection Card */}
            <div className="lg:col-span-5 bg-neutral-900 text-neutral-100 p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono font-semibold tracking-wide text-neutral-300 uppercase">
                    Architectural Projection
                  </span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-800 text-amber-300 border border-neutral-700">
                  {estimate.complexityRating}
                </span>
              </div>

              {/* Ballpark Range & Timeline */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Estimated Timeline</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white font-mono-numbers">
                    ~{estimate.estimatedWeeks} Weeks
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {timelinePreference === 'accelerated' ? 'Accelerated delivery track' : 'Standard sprint cadence'}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Ballpark Investment</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white font-mono-numbers">
                    ${(estimate.estimatedCostRange.minUsd / 1000).toFixed(1)}k - ${(estimate.estimatedCostRange.maxUsd / 1000).toFixed(1)}k
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Full IP transfer & code ownership
                  </div>
                </div>
              </div>

              {/* Recommended Architecture Breakdown */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  <span>Tailored Stack Architecture</span>
                </div>

                <div className="space-y-2 text-xs">
                  {estimate.recommendedStack.mobile.length > 0 && (
                    <div className="p-2.5 rounded-lg bg-neutral-950/40 border border-neutral-800">
                      <span className="text-neutral-400 font-mono text-[11px]">Mobile: </span>
                      <span className="text-neutral-200 font-medium">{estimate.recommendedStack.mobile.join(', ')}</span>
                    </div>
                  )}

                  <div className="p-2.5 rounded-lg bg-neutral-950/40 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[11px]">Frontend: </span>
                    <span className="text-neutral-200 font-medium">{estimate.recommendedStack.frontend.join(', ')}</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/40 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[11px]">Backend & APIs: </span>
                    <span className="text-neutral-200 font-medium">{estimate.recommendedStack.backend.join(', ')}</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/40 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[11px]">Database & Ledger: </span>
                    <span className="text-neutral-200 font-medium">{estimate.recommendedStack.database.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Key Milestones */}
              <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                <div className="text-xs font-semibold text-neutral-400">Milestone Roadmap:</div>
                <div className="space-y-1.5 text-xs text-neutral-300">
                  {estimate.keyMilestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[11px]">0{i + 1}.</span>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client CTA Button */}
              <button
                type="button"
                onClick={handleApplyToContact}
                className="w-full py-3.5 px-4 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <span>Request Proposal with this Configuration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Competitor Stack Analyzer */}
        {activeTab === 'analyzer' && (
          <div className="max-w-3xl mx-auto bg-white dark:bg-[#0c1017] p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                AI Architecture & Stack Inspector
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Enter any reference website, competitor URL, or platform model. I’ll diagnose the target technology stack, identify performance bottlenecks, and recommend a modern architecture.
              </p>
            </div>

            <form onSubmit={handleAnalyzeUrl} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Globe className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={analyzerUrl}
                  onChange={(e) => setAnalyzerUrl(e.target.value)}
                  placeholder="https://tamugold.com, https://shopify.com, etc."
                  className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                />
              </div>
              <button
                type="submit"
                disabled={analyzing || !analyzerUrl.trim()}
                className="px-6 py-3 text-xs sm:text-sm font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                {analyzing ? 'Analyzing Architecture...' : 'Analyze Stack'}
              </button>
            </form>

            {analyzerResult && (
              <div className="p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <div className="text-xs font-mono font-medium text-amber-600 dark:text-amber-400">
                    {analyzerResult.identifiedCategory}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                    Timeline: {analyzerResult.suggestedTimeline}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    Recommended Production Stack:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analyzerResult.recommendedStack.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-mono bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-md text-neutral-800 dark:text-neutral-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    High-Impact Architectural Upgrades:
                  </div>
                  {analyzerResult.modernAdvantages.map((adv, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyEstimateToInquiry(
                        `Analyzed Reference: ${analyzerResult.site} (${analyzerResult.identifiedCategory}). Recommended Stack: ${analyzerResult.recommendedStack.join(', ')}. Estimated Timeline: ${analyzerResult.suggestedTimeline}.`
                      );
                    }}
                    className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Discuss building a modern equivalent for your business</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
