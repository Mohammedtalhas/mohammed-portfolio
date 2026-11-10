import React, { useState } from 'react';
import { Smartphone, Layout, Server, Database, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface SkillItem {
  id: string;
  name: string;
  category: 'mobile' | 'frontend' | 'backend' | 'cloud';
  categoryLabel: string;
  experience: string;
  highlightProjects: string[];
  iconSvg: React.ReactNode;
  accentColor: string;
}

interface SkillsSectionProps {
  onFilterProjectsByTech?: (techName: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onFilterProjectsByTech }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'mobile' | 'frontend' | 'backend' | 'cloud'>('all');

  const skills: SkillItem[] = [
    {
      id: 'flutter',
      name: 'Flutter & Dart',
      category: 'mobile',
      categoryLabel: 'Cross-Platform Mobile',
      experience: 'Primary Mobile Framework',
      highlightProjects: ['Tamu Gold', 'SMS Deen', 'Meena Jewellers', 'BeeBag', 'TNReacts'],
      accentColor: '#02569B',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#02569B]">
          <path d="M14.314 0L2.3 12 6 15.7 21.684 0zm.014 11.072L7.914 17.486 14.328 24H21.7l-6.386-6.4 6.386-6.528z" />
        </svg>
      ),
    },
    {
      id: 'react-native',
      name: 'React Native',
      category: 'mobile',
      categoryLabel: 'Mobile App Engine',
      experience: 'Enterprise SuperApps',
      highlightProjects: ['ABCD - Aditya Birla Capital'],
      accentColor: '#61DAFB',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#61DAFB]">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: 'swift-ios',
      name: 'Swift & iOS SSO',
      category: 'mobile',
      categoryLabel: 'Native iOS Bridge',
      experience: 'Biometrics & Single Sign-On',
      highlightProjects: ['Aditya Birla Capital', 'NGO Auth Modules'],
      accentColor: '#F05138',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#F05138]">
          <path d="M20.25 12.35c-.15.42-.4.8-.75 1.15-2.25 2.25-5.95 2.15-8.45.2-1.25-.95-2.15-2.35-2.65-3.85-.35-.95-.45-1.9-.3-2.85-2.25 1.6-3.8 4.15-4.05 7.1-.35 4.3 2.5 8.1 6.8 9.1 4.7 1.1 9.4-1.6 10.7-6.2.2-.75.3-1.5.3-2.25 0-.8-.1-1.6-.3-2.4h-1.3z" />
        </svg>
      ),
    },
    {
      id: 'android-kotlin',
      name: 'Android & Kotlin',
      category: 'mobile',
      categoryLabel: 'Native Android SDK',
      experience: 'NDK & Play Store Deployments',
      highlightProjects: ['Tamu Gold Android', 'SMS Deen Client'],
      accentColor: '#3DDC84',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#3DDC84]">
          <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v6c0 .83.67 1.5 1.5 1.5S5 16.33 5 15.5v-6C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5zM15.53 2.16l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.62 1.24 12.51 1 11.35 1c-1.16 0-2.27.24-3.29.63L6.58.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3C5.3 3.32 4 5.48 4 8h14.7c0-2.52-1.3-4.68-3.17-5.84z" />
        </svg>
      ),
    },
    {
      id: 'react-next',
      name: 'React 19 & Next.js 15',
      category: 'frontend',
      categoryLabel: 'Modern Web & SSR',
      experience: 'App Router & Edge Caching',
      highlightProjects: ['Thursday Clothing', 'RunTensor', 'Studio Black'],
      accentColor: '#000000',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-neutral-900 dark:text-neutral-100">
          <path d="M18.665 21.978l-7.391-10.457v10.457H8.64V2.022h2.634v10.378l7.262-10.378h2.824L13.11 12.28l8.47 9.698h-2.915z" />
        </svg>
      ),
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'frontend',
      categoryLabel: 'Type-Safe Architecture',
      experience: 'End-to-End Contracts',
      highlightProjects: ['All Web & Mobile Codebases'],
      accentColor: '#3178C6',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#3178C6]">
          <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm14.836 7.5h2.578v1.781h-1.594v7.219h-1.969V9.281h-1.594V7.5h2.579zm-7.64 1.781H6.187V7.5h6.469v1.781H10.5v7.219H8.32V9.281z" />
        </svg>
      ),
    },
    {
      id: 'tailwind-css',
      name: 'Tailwind CSS v4',
      category: 'frontend',
      categoryLabel: 'Utility-First Styling',
      experience: 'Design Systems & Dual Themes',
      highlightProjects: ['Thursday Clothing', 'RunTensor', 'Portfolio'],
      accentColor: '#06B6D4',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#06B6D4]">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
      ),
    },
    {
      id: 'angular',
      name: 'Angular',
      category: 'frontend',
      categoryLabel: 'Enterprise Component Architecture',
      experience: 'Large-scale Dashboards',
      highlightProjects: ['Healthcare & POS Portals'],
      accentColor: '#DD0031',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#DD0031]">
          <path d="M12 2L2 5.5l1.5 13L12 22l8.5-3.5 1.5-13L12 2zm0 2.5l6.5 2.3-1.1 9.4L12 18.7l-5.4-2.5-1.1-9.4L12 4.5zM12 7l-3.5 8h1.7l.7-1.8h2.2l.7 1.8h1.7L12 7zm0 2.5l.8 2.2h-1.6L12 9.5z" />
        </svg>
      ),
    },
    {
      id: 'node-express',
      name: 'Node.js & Express',
      category: 'backend',
      categoryLabel: 'High-Concurrency Runtime',
      experience: 'REST & WebSocket Endpoints',
      highlightProjects: ['SMS Deen', 'Agrithread', 'RunTensor'],
      accentColor: '#5FA04E',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#5FA04E]">
          <path d="M12 2l10 5.8v11.6L12 22 2 17.2V7.8L12 2zm0 2.3L4.2 8.8v6.4L12 19.7l7.8-4.5V8.8L12 4.3z" />
        </svg>
      ),
    },
    {
      id: 'laravel',
      name: 'Laravel (PHP)',
      category: 'backend',
      categoryLabel: 'Robust Web Services',
      experience: 'Financial Core & OpenCart Bridges',
      highlightProjects: ['Tamu Gold Bullion Trading'],
      accentColor: '#FF2D20',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#FF2D20]">
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2l6.8 3.8L12 11.8 5.2 8 12 4.2zM5 9.8l6 3.4v6.6l-6-3.4V9.8zm14 6.6l-6 3.4v-6.6l6-3.4v6.6z" />
        </svg>
      ),
    },
    {
      id: 'websockets-realtime',
      name: 'WebSockets & Live Tickers',
      category: 'backend',
      categoryLabel: 'Sub-Second Streaming',
      experience: 'Live Price Feeds & Order Books',
      highlightProjects: ['Tamu Gold Live Rates', 'RunTensor Telemetry'],
      accentColor: '#F59E0B',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#F59E0B]">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H8l5-7v4h3l-5 7z" />
        </svg>
      ),
    },
    {
      id: 'postgresql-mysql',
      name: 'PostgreSQL & MySQL',
      category: 'cloud',
      categoryLabel: 'Relational ACID Databases',
      experience: 'Double-Entry Accounting Ledgers',
      highlightProjects: ['Tamu Gold Ledgers', 'Meena Jewellers POS'],
      accentColor: '#336791',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#336791]">
          <path d="M12 3c-4.97 0-9 1.79-9 4s4.03 4 9 4 9-1.79 9-4-4.03-4-9-4zm0 6c-4.41 0-8-1.34-8-3s3.59-3 8-3 8 1.34 8 3-3.59 3-8 3zm-9 3v4c0 2.21 4.03 4 9 4s9-1.79 9-4v-4c-2.02 1.39-5.32 2-9 2s-6.98-.61-9-2zm0 6v4c0 2.21 4.03 4 9 4s9-1.79 9-4v-4c-2.02 1.39-5.32 2-9 2s-6.98-.61-9-2z" />
        </svg>
      ),
    },
    {
      id: 'firebase-suite',
      name: 'Firebase & Cloud Messaging',
      category: 'cloud',
      categoryLabel: 'Serverless Real-Time Cloud',
      experience: 'FCM Push, Auth & Firestore',
      highlightProjects: ['BeeBag (GetBuzz)', 'TNReacts', 'SMS Deen Push'],
      accentColor: '#FFCA28',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#FFA000]">
          <path d="M4.656 15.562L6.875 1.78a.625.625 0 0 1 1.188-.125l3.25 6.094 2.125-3.97a.625.625 0 0 1 1.156.126L18.844 20H4.656zm14.812 4.438L18.75 6.875l-4.156 7.781 4.875 5.344zM3.938 17.5L5.5 8.125l4.312 8.094-5.875 1.281z" />
        </svg>
      ),
    },
    {
      id: 'docker-devops',
      name: 'Docker & Linux Cloud',
      category: 'cloud',
      categoryLabel: 'Containerization & Ops',
      experience: 'Zero-Downtime Linux Server Ops',
      highlightProjects: ['Tamu Gold Microservices', 'RunTensor Clusters'],
      accentColor: '#2496ED',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#2496ED]">
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186" />
        </svg>
      ),
    },
    {
      id: 'ecommerce-gateways',
      name: 'OpenCart, WooCommerce & Stripe',
      category: 'cloud',
      categoryLabel: 'Commerce & High-Ticket Payments',
      experience: 'FPX, Razorpay & Idempotent Webhooks',
      highlightProjects: ['Tamu Gold', 'SMS Deen', 'Thursday Clothing'],
      accentColor: '#635BFF',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#635BFF]">
          <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.977 15.613.5 12.776.5 6.64.5 2.658 3.86 2.658 8.868c0 4.954 3.738 6.84 7.643 8.358 2.67.978 3.568 1.63 3.568 2.607 0 .978-.89 1.543-2.316 1.543-2.587 0-5.385-1.127-7.25-2.22l-.93 5.62c1.785.83 4.887 1.724 8.04 1.724 6.444 0 10.59-3.238 10.59-8.498 0-4.665-3.41-6.844-8.027-8.852z" />
        </svg>
      ),
    },
  ];

  const filterTabs = [
    { key: 'all', label: 'All Technologies' },
    { key: 'mobile', label: 'Mobile & Native' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend & APIs' },
    { key: 'cloud', label: 'Cloud & Database' },
  ];

  const filteredSkills = skills.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.category === selectedFilter;
  });

  return (
    <section id="skills" className="py-24 border-t border-neutral-200 dark:border-neutral-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
              Technical Arsenal & Specialization
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
              Technical Skills & Tools
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Production-tested languages, frameworks, and cloud architectures applied directly to high-volume commercial systems.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-x-auto max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedFilter(tab.key as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedFilter === tab.key
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-sm font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-white/90 dark:bg-[#0c1017]/90 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 hover:border-amber-400/80 dark:hover:border-amber-500/80 transition-all duration-300 shadow-sm hover:shadow-lg group flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Icon & Category Header */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/80 group-hover:scale-110 transition-transform">
                    {skill.iconSvg}
                  </div>
                  <span className="text-[11px] font-mono font-medium text-neutral-400">
                    {skill.categoryLabel}
                  </span>
                </div>

                {/* Skill Name */}
                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {skill.experience}
                  </p>
                </div>

                {/* Shipped Deployments Context */}
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                  <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                    Shipped In:
                  </div>
                  <div className="flex flex-wrap gap-1 text-[11px] text-neutral-600 dark:text-neutral-300 font-mono">
                    {skill.highlightProjects.slice(0, 3).map((p, i) => (
                      <span key={i} className="inline-block">
                        {p}{i < Math.min(skill.highlightProjects.length - 1, 2) ? ' · ' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Filter Action */}
              <div className="pt-4 mt-auto">
                <a
                  href="#projects"
                  onClick={() => onFilterProjectsByTech && onFilterProjectsByTech(skill.name)}
                  className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center justify-between pt-2 border-t border-dashed border-neutral-100 dark:border-neutral-800/60"
                >
                  <span>View Case Studies</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
