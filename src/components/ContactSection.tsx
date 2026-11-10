import React, { useState, useEffect } from 'react';
import { Mail, Phone, Copy, Check, Sparkles, MessageSquare, Clock, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

interface ContactSectionProps {
  attachedScope: string;
  onClearScope: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  attachedScope,
  onClearScope,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Quick message composer state
  const [selectedProjectType, setSelectedProjectType] = useState('Flutter Mobile App (iOS & Android)');
  const [selectedBudget, setSelectedBudget] = useState('$5,000 – $10,000 USD');
  const [customNote, setCustomNote] = useState('');

  useEffect(() => {
    if (attachedScope) {
      setCustomNote(`I would like to discuss the following estimated scope:\n${attachedScope}`);
    }
  }, [attachedScope]);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  // WhatsApp formatted URL generator
  const getWhatsAppUrl = (customText?: string) => {
    if (customText) {
      return `https://wa.me/919092513847?text=${encodeURIComponent(customText)}`;
    }
    const lines = [
      `Hi Mohammed, I saw your portfolio and would like to discuss a project:`,
      `• Focus: ${selectedProjectType}`,
      `• Target Budget: ${selectedBudget}`,
    ];
    if (customNote.trim()) {
      lines.push(`• Notes / Scope: ${customNote.trim()}`);
    } else if (attachedScope) {
      lines.push(`• Scope: ${attachedScope}`);
    }
    return `https://wa.me/919092513847?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  // Mailto formatted URL generator
  const getMailtoUrl = () => {
    const subject = `[Project Inquiry] ${selectedProjectType}`;
    const bodyLines = [
      `Hi Mohammed,`,
      ``,
      `I would like to discuss an engineering engagement:`,
      `- Project Type: ${selectedProjectType}`,
      `- Target Budget: ${selectedBudget}`,
    ];
    if (customNote.trim()) {
      bodyLines.push(``, `Project Summary:`, customNote.trim());
    } else if (attachedScope) {
      bodyLines.push(``, `Attached Scope:`, attachedScope);
    }
    bodyLines.push(``, `Looking forward to your reply.`);
    return `mailto:talha5189s@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  return (
    <section id="contact" className="py-24 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Direct Engagement Portal
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
            Reach Out Directly
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            No complex forms to get lost in a database. Connect directly via WhatsApp or Email for instant technical feasibility, project scope discussions, or contract hiring.
          </p>
        </div>

        {/* Highlighted Direct Contact Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {/* Card 1: WhatsApp (Primary Highlighted Channel) */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-white dark:via-[#0c1017] to-white dark:to-[#0c1017] border-2 border-emerald-500/40 dark:border-emerald-500/30 shadow-lg shadow-emerald-500/5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-neutral-950 flex items-center justify-center shadow-md">
                    <MessageSquare className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      WhatsApp Chat
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Fastest Reply
                      </span>
                    </h3>
                    <p className="text-xs text-neutral-500">Direct mobile messaging · Typically responds within 1 hour</p>
                  </div>
                </div>
              </div>

              {/* Number Row */}
              <div className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Direct Number:</div>
                  <div className="text-sm sm:text-base font-mono font-bold text-neutral-900 dark:text-neutral-100 select-all">
                    (+91) 90925-13847
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+919092513847', 'phone')}
                  aria-label="Copy phone number"
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quick Prompt Chips */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                  Tap to launch with a pre-filled message:
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={getWhatsAppUrl('Hi Mohammed, I have a Flutter mobile app project to discuss.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
                  >
                    💬 Discuss Flutter App
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Mohammed, I would like to consult on a FinTech / UPI payment architecture.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
                  >
                    💳 FinTech Architecture
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Mohammed, I would like to check your availability for an upcoming contract role.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
                  >
                    🤝 Contract / Advisory
                  </a>
                </div>
              </div>
            </div>

            {/* Prominent Action Button */}
            <a
              href="https://wa.me/919092513847"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/25 transition-all cursor-pointer group"
            >
              <MessageSquare className="w-5 h-5 fill-neutral-950" />
              <span>Chat on WhatsApp Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Card 2: Direct Email (Highlighted Secondary Channel) */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-neutral-950 flex items-center justify-center shadow-md">
                    <Mail className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                      Direct Email
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-semibold uppercase tracking-wide">
                        RFPs & Specs
                      </span>
                    </h3>
                    <p className="text-xs text-neutral-500">Official business inquiries · Guaranteed response within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Email Address Row */}
              <div className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Direct Inbox:</div>
                  <div className="text-sm sm:text-base font-mono font-bold text-neutral-900 dark:text-neutral-100 select-all">
                    talha5189s@gmail.com
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('talha5189s@gmail.com', 'email')}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Additional Context */}
              <div className="space-y-3 pt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Based in Chennai, India (IST / UTC+5:30) with regular overlap across US, UK & SE Asia.</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Mutual NDA & confidentiality agreements supported for proprietary products.</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <a
              href="mailto:talha5189s@gmail.com?subject=[Project%20Inquiry]%20Mobile%20App%20Development"
              className="w-full py-4 px-6 rounded-2xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-md transition-all cursor-pointer group"
            >
              <Mail className="w-5 h-5 text-amber-400 dark:text-amber-600" />
              <span>Launch Email Draft</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Optional Interactive Quick-Composer (1-Click Format to WhatsApp or Email) */}
        <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>Optional: Quick Project Brief Formatter</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
              Compose Your Inquiry (Dispatches Directly to WhatsApp or Email)
            </h3>
            <p className="text-xs text-neutral-500">
              Select your requirements below to instantly generate a pre-formatted message sent directly to Mohammed with zero middleman.
            </p>
          </div>

          {/* Attached Scope Notice if present */}
          {attachedScope && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Estimated Scope Attached from Interactive Estimator:</span>
                </div>
                <p className="text-amber-900/80 dark:text-amber-200/80 text-[11px] leading-relaxed">
                  {attachedScope}
                </p>
              </div>
              <button
                type="button"
                onClick={onClearScope}
                className="text-[11px] text-amber-700 dark:text-amber-400 hover:underline shrink-0 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          {/* Project Type Chips */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              Project Category:
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                'Flutter Mobile App (iOS & Android)',
                'FinTech & Digital Ledger System',
                'Full-Stack Web MVP (React / Next.js)',
                'Architecture Audit & Performance Sprints',
              ].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedProjectType(type)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedProjectType === type
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range Chips */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              Target Budget Tier:
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                '$3,000 – $5,000 USD (Sprint MVP)',
                '$5,000 – $10,000 USD (Core Product)',
                '$10,000 – $25,000 USD (Comprehensive Suite)',
                '$25,000+ USD (Enterprise Ecosystem)',
              ].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedBudget(b)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedBudget === b
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Note */}
          <div className="space-y-1.5">
            <label htmlFor="custom-note" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              Brief Description or Timeline (Optional):
            </label>
            <textarea
              id="custom-note"
              rows={3}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Need to build a cross-platform fintech app with UPI payments and target launch in 8 weeks..."
              className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            />
          </div>

          {/* Instant Dispatch Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 stroke-[2.5]" />
              <span>Send Formatted Scope via WhatsApp</span>
            </a>
            <a
              href={getMailtoUrl()}
              className="py-3.5 px-6 rounded-2xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Send Formatted Scope via Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
