import {
  ProjectScopeInput,
  ProjectEstimateResult,
  ScopeModule,
  InquiryFormData,
  FormValidationResult,
  Project,
  ProjectCategory,
} from '../types';

export const AVAILABLE_SCOPE_MODULES: ScopeModule[] = [
  {
    id: 'auth_sso',
    name: 'Secure Auth & OAuth / Biometrics',
    description: 'JWT/OAuth2 session tokens, biometric FaceID/Fingerprint for mobile, multi-factor auth.',
    sprintEffort: 1,
    costIndex: 1200,
    category: 'core',
  },
  {
    id: 'fintech_wallet',
    name: 'Digital Asset / Gold Wallet & Ledger',
    description: 'Double-entry balance tracking, instant buy/sell locks, and real-time live price feeds.',
    sprintEffort: 3,
    costIndex: 4500,
    category: 'fintech',
  },
  {
    id: 'payment_gateways',
    name: 'Multi-Gateway Checkout & Webhooks',
    description: 'Stripe, Razorpay, FPX, or Apple Pay / Google Pay with resilient idempotent webhooks.',
    sprintEffort: 2,
    costIndex: 2500,
    category: 'fintech',
  },
  {
    id: 'realtime_charts',
    name: 'Live Market Telemetry & Tickers',
    description: 'Sub-second WebSocket candlestick chart streams, order books, and price alerts.',
    sprintEffort: 2,
    costIndex: 2800,
    category: 'fintech',
  },
  {
    id: 'admin_cms',
    name: 'Back-office Admin & RBAC Portal',
    description: 'Audit logs, KYC verification queues, inventory management, and role-based access.',
    sprintEffort: 2,
    costIndex: 3000,
    category: 'core',
  },
  {
    id: 'push_notifications',
    name: 'FCM Push Notifications & Automations',
    description: 'Targeted campaigns, order status pings, and rich push alerts on iOS and Android.',
    sprintEffort: 1,
    costIndex: 1100,
    category: 'growth',
  },
  {
    id: 'offline_sync',
    name: 'Offline-First SQLite / Hive Database',
    description: 'Optimistic local writes with background conflict-free sync when connection resumes.',
    sprintEffort: 2,
    costIndex: 2900,
    category: 'infra',
  },
  {
    id: 'ai_inference',
    name: 'AI Model / LLM Orchestration API',
    description: 'Serverless model pipelines, streaming chat tokens, embeddings, and telemetry.',
    sprintEffort: 2,
    costIndex: 3200,
    category: 'infra',
  },
];

export function calculateProjectEstimate(input: ProjectScopeInput): ProjectEstimateResult {
  const baseWeeksMap = {
    'mobile': 3,
    'web': 2.5,
    'cross-platform': 4,
    'fintech-superapp': 5,
  };

  const baseCostMap = {
    'mobile': 3500,
    'web': 3000,
    'cross-platform': 4800,
    'fintech-superapp': 6500,
  };

  let totalWeeks = baseWeeksMap[input.platform] || 3;
  let totalMinCost = baseCostMap[input.platform] || 3000;

  for (const modId of input.selectedModules) {
    const found = AVAILABLE_SCOPE_MODULES.find((m) => m.id === modId);
    if (found) {
      totalWeeks += found.sprintEffort;
      totalMinCost += found.costIndex;
    }
  }

  if (input.timelinePreference === 'accelerated') {
    // accelerated delivery condenses weeks by parallel tracks but adds ~15% overhead
    totalWeeks = Math.max(2, Math.round(totalWeeks * 0.75));
    totalMinCost = Math.round(totalMinCost * 1.15);
  }

  const maxUsd = Math.round(totalMinCost * 1.35);

  let complexityRating: 'Moderate' | 'High' | 'Enterprise Scale' = 'Moderate';
  if (totalWeeks > 8 || input.platform === 'fintech-superapp' || input.selectedModules.length >= 5) {
    complexityRating = 'Enterprise Scale';
  } else if (totalWeeks >= 5 || input.selectedModules.length >= 3) {
    complexityRating = 'High';
  }

  // Recommended architecture tailored to Mohammed's core mastery
  const recommendedStack = {
    frontend: ['Next.js 15 / React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    mobile:
      input.platform === 'web'
        ? []
        : input.platform === 'fintech-superapp'
        ? ['Flutter / Dart (Cubit)', 'UPI / UPI Lite & BBPS', 'Native Swift & Kotlin Bridges']
        : ['Flutter (iOS + Android, Cubit)', 'Native Kotlin & Swift Bridges'],
    backend:
      input.platform === 'fintech-superapp'
        ? ['Node.js / Express', 'Laravel REST API', 'Redis Cache']
        : ['Node.js / TypeScript', 'Firebase Cloud Functions'],
    database:
      input.platform === 'fintech-superapp'
        ? ['PostgreSQL / MySQL (ACID Transactions)', 'Firebase Firestore', 'Redis']
        : ['PostgreSQL', 'Firebase Firestore'],
  };

  const keyMilestones = [
    'Architecture blueprint, UX wireframes & API contracts',
    'Core schema, authentication & design system delivery',
    'Feature module implementation & live sandbox testing',
    'Stress testing, security audit & production deployment',
  ];

  return {
    recommendedStack,
    estimatedWeeks: totalWeeks,
    estimatedCostRange: {
      minUsd: totalMinCost,
      maxUsd,
    },
    complexityRating,
    keyMilestones,
  };
}

export function validateInquiryForm(form: InquiryFormData): FormValidationResult {
  const errors: Record<string, string> = {};

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please provide your name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email || !emailRegex.test(form.email.trim())) {
    errors.email = 'Please provide a valid business email address.';
  }

  if (!form.message || form.message.trim().length < 10) {
    errors.message = 'Please share a brief project summary or requirement (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProjects(
  projects: Project[],
  category: ProjectCategory,
  searchQuery: string = ''
): Project[] {
  const query = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) return false;

    if (!query) return true;

    return (
      project.title.toLowerCase().includes(query) ||
      project.shortDesc.toLowerCase().includes(query) ||
      project.technologies.some((t) => t.toLowerCase().includes(query)) ||
      project.clientName.toLowerCase().includes(query)
    );
  });
}
