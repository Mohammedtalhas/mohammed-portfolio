import React from 'react';
import { Download, ExternalLink, ShieldCheck, Terminal, Award, Laptop, CheckCircle2, FileText } from 'lucide-react';
import { TOOLKIT_CATEGORIES } from '../data/projectsData';

export const AboutAndExperience: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait, Resume Download & Key Principles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-900 aspect-square max-w-md mx-auto lg:max-w-none shadow-xl">
              <img
                src="/images/profile/talha.jpeg"
                alt="Mohammed Talha senior software engineer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="text-xl font-bold flex items-center justify-between">
                  <span>Mohammed Talha</span>
                  <span className="text-xs font-mono font-medium text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                    5+ Yrs Exp
                  </span>
                </div>
                <div className="text-xs text-neutral-300 font-mono">
                  Lead Flutter & Full-Stack Engineer · Vellore / Chennai, India
                </div>
              </div>
            </div>

            {/* Direct Resume Download & Verification Card */}
            <div className="p-5 rounded-2xl bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 dark:border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-center sm:text-left">
                <div className="text-xs font-bold text-neutral-900 dark:text-neutral-100 flex items-center justify-center sm:justify-start gap-1.5">
                  <FileText className="w-4 h-4 text-amber-500" />
                  <span>Official Curriculum Vitae</span>
                </div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                  Updated with 20M+ active user fintech delivery & Atos excellence awards.
                </p>
              </div>

              <a
                href="/assets/aistudio/Mohammed_Talha_Resume_Flutter_Mobile_Developer.docx_d1939ef1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </a>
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

              {/* Profiles & Contact Links */}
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
                Background & Professional Overview
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
                Engineering Regulated FinTech & Mobile Systems at Enterprise Scale
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                <p>
                  I am a senior Flutter mobile and full-stack application developer with 5+ years of production experience architecting, building, and scaling cross-platform ecosystems. My core track record spans regulated fintech products serving <strong className="text-neutral-900 dark:text-white font-semibold">20M+ active users</strong>, high-volume digital bullion trading platforms clearing <strong className="text-neutral-900 dark:text-white font-semibold">$12M+ annually</strong>, and high-conversion e-commerce applications.
                </p>
                <p>
                  At <strong className="text-neutral-900 dark:text-white font-semibold">Aditya Birla Capital</strong>, I serve as Assistant Applications Manager leading the mobile payments module in Flutter. I spearheaded the architectural migration of the core mobile app from a legacy structure into a robust, testable Cubit state management pattern, architected UPI Lite micro-payments for sub-second execution speeds, and integrated Bharat Bill Payment System (BBPS) and PPI payment instruments.
                </p>
                <p>
                  I specialize in native Android/iOS interoperability using Kotlin and Swift (biometric FaceID, hardware SSO, Apigee API Gateway), alongside full-stack backend microservices in Node.js, .NET Core, FastAPI, and Laravel with auto-scaling GCP and Azure cloud deployments.
                </p>
              </div>
            </div>

            {/* Career Timeline Highlights with verified dates from resume */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400">
                  Verified Career Milestones & Leadership
                </div>
                <span className="text-[11px] font-mono text-neutral-400">2019 – Present</span>
              </div>

              <div className="space-y-3 text-xs">
                {/* Aditya Birla Capital */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      <span>Assistant Applications Manager</span>
                      <span className="text-[11px] font-mono font-medium text-amber-500">· Aditya Birla Capital</span>
                    </div>
                    <span className="font-mono text-neutral-400 text-[11px]">Nov 2025 – Present</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-xs">
                    Promoted internally to lead the mobile payments module in Flutter. Spearheaded the architectural overhaul of the core codebase to Cubit state management, vastly improving test coverage and modularity. Architected UPI Lite functionality for instant micro-payments, delivered regulated PPI (Prepaid Payment Instruments), and directed flavor-based configurations across Dev, Staging, and Production.
                  </p>
                </div>

                {/* Dexian (Vendor for Aditya Birla Capital) */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      <span>Senior Software Engineer</span>
                      <span className="text-[11px] font-mono font-medium text-neutral-500 dark:text-neutral-400">· Dexian (Vendor for Aditya Birla Capital)</span>
                    </div>
                    <span className="font-mono text-neutral-400 text-[11px]">Dec 2024 – Nov 2025</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-xs">
                    Engineered core fintech integrations for UPI and BBPS (Bharat Bill Payment System) in Flutter. Contributed to a comprehensive UI/UX overhaul scaling app usability and performance for an active user base exceeding 20M+. Embedded analytics workflows with Firebase Analytics and automated push retention campaigns via FCM.
                  </p>
                </div>

                {/* Beebag */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      <span>Software Development Engineer</span>
                      <span className="text-[11px] font-mono font-medium text-emerald-500">· Beebag (Malaysia)</span>
                    </div>
                    <span className="font-mono text-neutral-400 text-[11px]">Aug 2023 – Dec 2024</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-xs">
                    Built cross-platform application in Flutter (mobile) & Angular (web) using GetX and NgRx. Orchestrated .NET Core microservices API with Apigee API Gateway, deployed on GCP with auto-scaling. Developed a custom containerized Docker AI OCR model to extract text from receipts and streaming WebSockets for merchant analytics.
                  </p>
                </div>

                {/* Atos */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      <span>Associate Consultant</span>
                      <span className="text-[11px] font-mono font-medium text-blue-500">· Atos</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">
                        <Award className="w-3 h-3" /> 2x Excellence Award Winner
                      </span>
                    </div>
                    <span className="font-mono text-neutral-400 text-[11px]">Jul 2021 – Aug 2023</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-xs">
                    Led migration of legacy systems to the cloud using Terraform and Azure CI/CD. Built full-stack web applications using Angular frontend and .NET Core microservices deployed to Azure Function Apps. Enforced SonarQube quality gates and received the Atos Excellence Award twice for outstanding delivery.
                  </p>
                </div>

                {/* Freelance */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      <span>Full Stack & Mobile Developer</span>
                      <span className="text-[11px] font-mono font-medium text-neutral-500">· Independent Practice</span>
                    </div>
                    <span className="font-mono text-neutral-400 text-[11px]">Sep 2019 – Jun 2021</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-xs">
                    Built custom Flutter mobile applications integrated with OpenCart, Shopify, and WooCommerce APIs. Engineered native Swift Single Sign-On (SSO) authentication services and deployed applications to Linux VPS infrastructure.
                  </p>
                </div>
              </div>
            </div>



            {/* Categorized Production Toolkit */}
            <div className="space-y-4 pt-2">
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
          </div>
        </div>
      </div>
    </section>
  );
};
