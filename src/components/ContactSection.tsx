import React, { useState, useEffect } from 'react';
import { Mail, Phone, Copy, Check, Send, Sparkles, MessageSquare, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { InquiryFormData } from '../types';
import { validateInquiryForm } from '../utils/estimator';

interface ContactSectionProps {
  attachedScope: string;
  onClearScope: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  attachedScope,
  onClearScope,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    projectType: 'Mobile App (Flutter / React Native)',
    budgetRange: '$5,000 – $10,000 USD',
    message: '',
    configuredScope: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (attachedScope) {
      setFormData((prev) => ({
        ...prev,
        configuredScope: attachedScope,
        message: prev.message ? prev.message : `Hi Mohammed, I'd like to discuss the following scope:\n${attachedScope}`,
      }));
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <section id="contact" className="py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400">
            Start a Conversation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
            Let’s Build Something Exceptional
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Have a project brief, an architectural challenge, or a mobile app vision? Reach out directly to discuss timelines, technical feasibility, and next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Access & Availability */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Cards */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-5 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Direct Communication Channels
              </div>

              {/* Email Block */}
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Business Inquiries & RFPs:
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-mono font-medium text-neutral-900 dark:text-neutral-100 select-all">
                      talha5189s@gmail.com
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('talha5189s@gmail.com', 'email')}
                    aria-label="Copy email address"
                    className="p-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copiedEmail && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Email copied to clipboard!
                  </p>
                )}
              </div>

              {/* Phone / WhatsApp Block */}
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Direct Line & WhatsApp:
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-mono font-medium text-neutral-900 dark:text-neutral-100 select-all">
                      (+91) 866-785-1162
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <a
                      href="https://wa.me/918667851162"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded transition-colors"
                    >
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('+918667851162', 'phone')}
                      aria-label="Copy phone number"
                      className="p-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
                    >
                      {copiedPhone ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {copiedPhone && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Phone number copied to clipboard!
                  </p>
                )}
              </div>

              {/* Response Promise */}
              <div className="pt-2 flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Response guarantee: Within 24 hours on all qualified inquiries.</span>
              </div>
            </div>

            {/* Timezone & Working Model */}
            <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-[#0c1017] border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Global Timezone Coverage
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Based in Chennai, India (IST / UTC+5:30). Regularly collaborate across European (BST/CEST), US East Coast (EDT), and Southeast Asian (SGT/MYT) working hours with dedicated daily overlap.
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>NDA & Confidentiality Agreements Welcomed</span>
              </div>
            </div>
          </div>

          {/* Right Column: Client Inquiry & Scope Submission Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0c1017] p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-12 px-4 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                  Inquiry Dispatched Successfully!
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-neutral-900 dark:text-white">{formData.name}</span>. I have received your project details and will review the requirements and respond to <span className="font-mono text-amber-500">{formData.email}</span> within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        projectType: 'Mobile App (Flutter / React Native)',
                        budgetRange: '$5,000 – $10,000 USD',
                        message: '',
                        configuredScope: '',
                      });
                      onClearScope();
                    }}
                    className="px-5 py-2.5 text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Scope Attachment Banner (If passed from Estimator) */}
                {formData.configuredScope && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Attached Project Scope Configuration</span>
                      </div>
                      <p className="text-amber-900/80 dark:text-amber-200/80 text-[11px] leading-relaxed">
                        {formData.configuredScope}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((p) => ({ ...p, configuredScope: '' }));
                        onClearScope();
                      }}
                      className="text-[11px] text-amber-700 dark:text-amber-400 hover:underline shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Your Name <span className="text-amber-500">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    />
                    {errors.name && <p className="text-[11px] text-rose-500">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Business Email <span className="text-amber-500">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    />
                    {errors.email && <p className="text-[11px] text-rose-500">{errors.email}</p>}
                  </div>
                </div>

                {/* Project Category & Budget Range */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-type" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Project Nature
                    </label>
                    <select
                      id="inquiry-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    >
                      <option value="Mobile App (Flutter / React Native)">Mobile App (Flutter / React Native)</option>
                      <option value="FinTech & Digital Ledger System">FinTech & Digital Ledger System</option>
                      <option value="Full-Stack Web MVP (Next.js)">Full-Stack Web MVP (Next.js)</option>
                      <option value="Headless E-Commerce & Retail">Headless E-Commerce & Retail</option>
                      <option value="Legacy Refactor & Architecture Audit">Legacy Refactor & Architecture Audit</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-budget" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Target Budget Range (USD)
                    </label>
                    <select
                      id="inquiry-budget"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    >
                      <option value="$3,000 – $5,000 USD">$3,000 – $5,000 USD (Sprint MVP)</option>
                      <option value="$5,000 – $10,000 USD">$5,000 – $10,000 USD (Core Product)</option>
                      <option value="$10,000 – $25,000 USD">$10,000 – $25,000 USD (Comprehensive Suite)</option>
                      <option value="$25,000+ USD">$25,000+ USD (Enterprise Ecosystem)</option>
                    </select>
                  </div>
                </div>

                {/* Message / Brief */}
                <div className="space-y-1.5">
                  <label htmlFor="inquiry-message" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Project Summary & Desired Timeline <span className="text-amber-500">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe what you are building, key user journeys, any existing systems, and target launch date..."
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                  />
                  {errors.message && <p className="text-[11px] text-rose-500">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 text-xs sm:text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <span>Routing Inquiry...</span>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
