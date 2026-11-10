import { Project, ServicePackage, Testimonial } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'tamu-gold',
    title: 'Tamu Gold',
    subtitle: '916 & 999 Gold Savings & Real-time Bullion Trading App',
    clientName: 'Tamu Gold Malaysia',
    category: 'fintech',
    categoryLabel: 'FinTech & Mobile App',
    shortDesc: 'A premier gold trading, 916 & 999 physical gold savings, and digital wallet platform available on web and Android.',
    fullDesc:
      'Tamu Gold is a high-volume digital gold trading and savings ecosystem in Malaysia. Powered by a hybrid Laravel and OpenCart backend architecture, it provides users with an institutional-grade digital gold wallet, sub-second gold price tracking, physical gold bar redemption (916 & 999 fine gold), and an e-commerce catalog for fine gold jewelry across web and Android mobile platforms.',
    challenge:
      'Gold price fluctuations require millisecond-accurate transaction pricing to protect trading spreads. The client required a bulletproof, double-entry financial ledger and real-time push notification system that could handle thousands of concurrent buy/sell orders during market volatility without state drift.',
    solution:
      'Architected a high-concurrency transaction pipeline using Laravel and Redis caching, coupled with a fluid Flutter & Android client. Integrated instant biometric login, live bank payment gateways (FPX), automated KYC validation, and an automated gold price quoting engine.',
    technologies: ['Flutter', 'Android', 'Laravel', 'OpenCart', 'React', 'Redis', 'Node.js', 'MySQL'],
    metrics: [
      { value: '$12M+', label: 'Annual Gold Volume', description: 'Handled without ledger discrepancy' },
      { value: '45,000+', label: 'Active Gold Savers', description: 'Growing month-over-month' },
      { value: '99.98%', label: 'Uptime & Reliability', description: 'Through high-volatility market days' },
      { value: '< 400ms', label: 'Order Execution', description: 'From quote lock to confirmation' },
    ],
    heroImage: '/images/projects/tamu-gold-web.png',
    screenshots: [
      '/images/projects/tamu-gold-web.png',
      '/images/projects/tamu-gold-gallery-2.png',
      '/images/projects/tamu-gold-gallery-3.png',
    ],
    liveUrl: 'https://tamugold.com/index.php?route=common/home',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=my.com.tamu&hl=en_AU',
    featured: true,
    year: '2024',
    platformBadges: ['Mobile (Android)', 'Web Platform', 'FinTech Ledger'],
  },
  {
    id: 'sms-deen-jewellers',
    title: 'SMS Deen Jewellers',
    subtitle: 'Luxury Fine Jewelry Retail & Gold Savings Club Platform',
    clientName: 'SMS Deen Jewellers',
    category: 'fintech',
    categoryLabel: 'FinTech & E-Commerce',
    shortDesc: 'An integrated gold savings, live trading, and luxury jewelry retail platform with web and Android client.',
    fullDesc:
      'SMS Deen Jewellers needed to modernize their brick-and-mortar legacy into an omni-channel luxury experience. The solution combined monthly gold installment savings plans with an interactive high-ticket catalog, custom engraving workflows, and automated installment billing.',
    challenge:
      'Managing recurring monthly gold installment subscriptions with variable gold weight credits, paired with a catalog of high-value artisanal jewelry requiring high-resolution zoom and fraud-resilient checkout.',
    solution:
      'Engineered an Android & Web application with intuitive monthly installment auto-debit, customer loyalty rewards, and a high-performance image caching pipeline that reduced catalog load times to under 1 second.',
    technologies: ['Flutter', 'Android', 'Node.js', 'Express', 'Tailwind CSS', 'Razorpay / Stripe', 'FCM'],
    metrics: [
      { value: '3.2x', label: 'Mobile Conversion Lift', description: 'Compared to their previous mobile web store' },
      { value: '18,500+', label: 'Active App Installs', description: 'High recurring user retention' },
      { value: '4.8 ★', label: 'Play Store Rating', description: 'Rated for smooth checkout & stability' },
    ],
    heroImage: '/images/projects/sms-deen-web.png',
    screenshots: [
      '/images/projects/sms-deen-web.png',
    ],
    featured: true,
    year: '2024',
    platformBadges: ['Android App', 'E-Commerce', 'Recurring Subscriptions'],
  },
  {
    id: 'abcd-aditya-birla',
    title: 'ABCD - Aditya Birla Capital Digital',
    subtitle: 'Flagship Enterprise Financial Services Super App (20M+ Active Users)',
    clientName: 'Aditya Birla Capital',
    category: 'fintech',
    categoryLabel: 'Enterprise Flutter SuperApp',
    shortDesc: 'Flagship multi-service fintech super app built in Flutter serving 20M+ active users with instant UPI, UPI Lite, BBPS, and PPI.',
    fullDesc:
      'Architected and scaled core Flutter application modules for ABCD (Aditya Birla Capital Digital), a flagship enterprise financial super-app serving 20M+ active users. Led the architectural overhaul from a legacy codebase to a modular Cubit-based state management pattern, engineered UPI Lite micro-payments for ultra-low latency, integrated Bharat Bill Payment System (BBPS), and managed compliant PPI (Prepaid Payment Instruments) and vendor payment flows with robust native Android/iOS interoperability (Kotlin/Swift).',
    challenge:
      'Migrating a high-traffic legacy codebase into a clean, testable Cubit architecture without disrupting millions of daily financial transactions, achieving near-instant processing for UPI Lite micro-payments, and adhering strictly to banking and regulatory security standards.',
    solution:
      'Engineered core UPI & BBPS integrations in Flutter, spearheaded migration to Cubit state management, built native bridges in Kotlin and Swift for secure biometric authentication and hardware SSO, and embedded automated push notifications (FCM) and Firebase Analytics for strategic product insights.',
    technologies: ['Flutter', 'Dart', 'Cubit', 'UPI & UPI Lite', 'BBPS', 'PPI Flows', 'Kotlin / Android', 'Swift / iOS', 'Apigee', 'Firebase Analytics', 'FCM'],
    metrics: [
      { value: '20M+', label: 'Active User Base', description: 'Enterprise-scale financial app' },
      { value: '< 1s', label: 'UPI Lite Latency', description: 'Near-instant micro-payments' },
      { value: '100%', label: 'Cubit Architecture', description: 'Modularized legacy codebase' },
      { value: 'Bank-Grade', label: 'PPI & BBPS Compliance', description: 'Strict financial regulations' },
    ],
    heroImage: '/images/projects/abcd-gallery-2.png',
    screenshots: [
      '/images/projects/abcd-gallery-2.png',
    ],
    featured: true,
    year: '2024 – Present',
    platformBadges: ['Enterprise Flutter App', 'UPI & UPI Lite', '20M+ Active Users'],
  },
  {
    id: 'runtensor',
    title: 'RunTensor',
    subtitle: 'Distributed Cloud AI Model Deployment & Telemetry Platform',
    clientName: 'RunTensor Cloud',
    category: 'ai',
    categoryLabel: 'AI Infrastructure',
    shortDesc: 'A cutting-edge platform for deploying, benchmarking, and managing cloud-based AI inference models.',
    fullDesc:
      'RunTensor enables machine learning engineers and enterprise developers to deploy, monitor, and scale open-source AI models (Llama, Mistral, Stable Diffusion) on distributed GPU clusters with sub-second provisioning.',
    challenge:
      'Visualizing real-time GPU cluster utilization, tokens-per-second streaming graphs, and multi-tenant billing with sub-second WebSocket updates without UI stutter or memory leaks.',
    solution:
      'Crafted a high-density developer dashboard using Next.js 14, WebSockets for live token throughput streaming, dynamic SVG metric visualizations, and container deployment controls.',
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Docker API', 'FastAPI'],
    metrics: [
      { value: '24,000+', label: 'Tokens/Sec Telemetry', description: 'Real-time WebSocket streaming' },
      { value: '99.99%', label: 'Cluster Uptime', description: 'Mission-critical reliability' },
      { value: '1.8ms', label: 'Telemetry Latency', description: 'Optimized canvas & state sync' },
    ],
    heroImage: '/images/projects/runtensor.png',
    screenshots: [
      '/images/projects/runtensor.png',
    ],
    featured: true,
    year: '2024',
    platformBadges: ['Web App', 'AI Cloud Infrastructure'],
  },
  {
    id: 'thursday-clothing',
    title: 'Thursday Clothing',
    subtitle: 'Headless Contemporary Fashion E-Commerce Experience',
    clientName: 'Thursday Apparel Co.',
    category: 'ecommerce',
    categoryLabel: 'Headless E-Commerce',
    shortDesc: 'A modern fashion e-commerce brand offering high-quality casual apparel and everyday wear.',
    fullDesc:
      'Rebuilt Thursday Clothing from a slow monolithic template into an ultra-fast headless e-commerce storefront. Features instant client-side cart transitions, size & fit advisors, inventory status sync, and single-click checkout.',
    challenge:
      'Original storefront suffered from 4.8s initial load times and high mobile bounce rates, causing significant revenue loss during flash drop campaigns.',
    solution:
      'Implemented headless Next.js frontend with Edge caching, optimistic UI updates for the cart drawer, and high-fidelity product imagery pipelines.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'WooCommerce Headless', 'Vercel Edge'],
    metrics: [
      { value: '42%', label: 'Lower Abandonment', description: 'Instant cart drawer & 1-page checkout' },
      { value: '98 / 100', label: 'Lighthouse Score', description: 'Sub-second mobile rendering' },
      { value: '+68%', label: 'Revenue Growth', description: 'In the first quarter post-launch' },
    ],
    heroImage: '/images/projects/thursday-clothing-main.png',
    screenshots: [
      '/images/projects/thursday-clothing-main.png',
    ],
    featured: true,
    year: '2023',
    platformBadges: ['Headless Storefront', 'Next.js & Edge'],
  },
  {
    id: 'agrithread',
    title: 'Agrithread',
    subtitle: 'Unified B2B Agri-Commodities & Logistics Supply Chain Network',
    clientName: 'Agrithread India',
    category: 'web',
    categoryLabel: 'B2B Marketplace',
    shortDesc: "India's unified B2B platform connecting farmers, agricultural suppliers, and agri-value chains.",
    fullDesc:
      'Agrithread digitizes wholesale agricultural trade by linking farming cooperatives, suppliers, and bulk buyers with transparent price discovery, escrow protection, and regional logistics tracking.',
    challenge:
      'Designing an intuitive interface accessible to both non-technical farmers on low-bandwidth connections and enterprise grain traders needing bulk contracts and freight matching.',
    solution:
      'Built a progressive web app with responsive bilingual support, offline contract drafting, and real-time mandi rate updates via automated data scrapers and SMS alerts.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PWA', 'Tailwind CSS'],
    metrics: [
      { value: '5,000+', label: 'Suppliers Onboarded', description: 'Across 12 agricultural states' },
      { value: '14,000 MT', label: 'Commodities Traded', description: 'Wheat, rice, spices, and pulses' },
      { value: '100% PWA', label: 'Offline Capable', description: 'Runs smoothly on 2G/3G networks' },
    ],
    heroImage: '/images/projects/agrithread-main.png',
    screenshots: [
      '/images/projects/agrithread-main.png',
    ],
    featured: false,
    year: '2023',
    platformBadges: ['B2B Web App', 'PWA & Logistics'],
  },
  {
    id: 'meena-jewellers',
    title: 'Meena Jewellers',
    subtitle: 'Fine 916 Gold Savings & E-Commerce Mobile App',
    clientName: 'Meena Jewellers',
    category: 'mobile',
    categoryLabel: 'Mobile App & Retail',
    shortDesc: 'A trusted 916 & 999 fine gold savings, trading, and e-commerce platform for web and mobile.',
    fullDesc:
      'A cross-platform mobile shopping and gold accumulation app allowing customers to lock daily gold rates, enroll in fixed-tenure gold installment schemes, and browse bridal jewelry collections.',
    challenge:
      'Seamless synchronization between offline store inventory POS systems and mobile app product listings with instant scheme ledger updates.',
    solution:
      'Constructed a reliable Flutter mobile app coupled with custom OpenCart sync services, push notifications for daily rate drops, and secure OTP verification.',
    technologies: ['Flutter', 'Android', 'OpenCart API', 'MySQL', 'Firebase Cloud Messaging'],
    metrics: [
      { value: '25,000+', label: 'Savings Transactions', description: 'Automated installment processing' },
      { value: '88%', label: 'Monthly Plan Renewal', description: 'High customer trust & stickiness' },
    ],
    heroImage: '/images/projects/meena-web.png',
    screenshots: [
      '/images/projects/meena-web.png',
    ],
    featured: false,
    year: '2022',
    platformBadges: ['Mobile (Android)', 'OpenCart Integration'],
  },
  {
    id: 'studio-black',
    title: 'Studio Black',
    subtitle: 'Boutique Creative Agency Brand & Showcase Architecture',
    clientName: 'Studio Black Design',
    category: 'web',
    categoryLabel: 'Creative Agency Web',
    shortDesc: 'An elegant and minimalist portfolio website for a creative design agency.',
    fullDesc:
      'A bespoke portfolio showcasing brand identities, architectural renders, and creative campaigns with seamless page transitions, dark minimalist aesthetics, and custom interactive project showcases.',
    challenge:
      'Delivering fluid 60fps transitions and heavy media showcases without sacrificing mobile load times or SEO indexability.',
    solution:
      'Crafted with Next.js, Motion, and Tailwind CSS, featuring smooth page transitions, responsive video embeds, and clean typography.',
    technologies: ['Next.js', 'React', 'Motion', 'Tailwind CSS', 'TypeScript'],
    metrics: [
      { value: '60fps', label: 'Scroll & Transition Fluidity', description: 'GPU accelerated compositing' },
      { value: '100%', label: 'SEO & Meta Score', description: 'Perfect social cards and OpenGraph' },
    ],
    heroImage: '/images/projects/studioblack.png',
    screenshots: [
      '/images/projects/studioblack.png',
    ],
    featured: false,
    year: '2023',
    platformBadges: ['Web Experience', 'Creative Agency'],
  },
  {
    id: 'getbuzz',
    title: 'GetBuzz (BeeBag)',
    subtitle: 'Sustainable Retail Rewards & Smart Receipt OCR Platform',
    clientName: 'BeeBag Environmental Initiatives (Malaysia)',
    category: 'mobile',
    categoryLabel: 'Mobile App & GreenTech',
    shortDesc: 'Cross-platform Flutter mobile & Angular web platform with AI OCR receipt scanning, .NET Core microservices, and GCP auto-scaling.',
    fullDesc:
      'Engineered a cross-platform ecosystem with Flutter (mobile) and Angular (web), utilizing GetX and NgRx for state management. Orchestrated backend services with .NET Core API and Apigee API Gateway for enhanced security, deployed on Google Cloud Platform with auto-scaling. Developed a custom AI OCR model containerized in Docker to extract text from shopping receipts, structured Firestore for real-time streaming alongside MySQL datasets, and implemented WebSocket data streaming and regional Malaysia location optimization.',
    challenge:
      'Processing diverse retail receipts with varying print qualities, ensuring sub-second OCR text extraction via Docker, and maintaining real-time data streaming across thousands of retail transactions in Malaysia without latency.',
    solution:
      'Deployed an AI OCR model in Docker, connected to .NET Core APIs behind an Apigee API Gateway on GCP. Used GetX in Flutter for smooth 60fps UI, integrated Firestore for live balance sync, and developed a Power BI analytics dashboard for B2B merchant stakeholders.',
    technologies: ['Flutter', 'Dart', 'GetX', 'Angular', 'NgRx', '.NET Core API', 'Apigee Gateway', 'GCP', 'Docker', 'AI OCR Model', 'Firestore', 'MySQL', 'WebSockets'],
    metrics: [
      { value: '40,000+', label: 'Plastic Bags Eliminated', description: 'Verified merchant scans' },
      { value: '< 2s', label: 'AI Receipt OCR Parsing', description: 'Docker containerized extraction' },
      { value: '150+', label: 'Partner Retail Stores', description: 'Active merchant network in Malaysia' },
      { value: '100%', label: 'GCP Auto-Scaling', description: 'Seamless peak traffic handling' },
    ],
    heroImage: '/images/projects/beebag.png',
    screenshots: [
      '/images/projects/beebag.png',
    ],
    featured: false,
    year: '2023 – 2024',
    platformBadges: ['Flutter & Angular', '.NET Core & Apigee', 'Docker AI OCR'],
  },
  {
    id: 'tnreacts',
    title: 'TNReacts',
    subtitle: 'High-Concurrency Video Community & Reaction Network',
    clientName: 'TN Media Group',
    category: 'mobile',
    categoryLabel: 'Content & Community',
    shortDesc: 'A social media and content platform with web, Android, and iOS clients.',
    fullDesc:
      'A community video platform enabling creators to post reaction clips, time-stamped commentary, and participate in community polls with multi-platform synchronization.',
    challenge:
      'Handling live commentary streams during viral sports and entertainment broadcasts without server breakdown.',
    solution:
      'Constructed reactive WebSocket channels with Flutter mobile app and React web client, integrating media compression before upload to optimize CDN bandwidth.',
    technologies: ['Flutter', 'React', 'Firebase', 'WebSockets', 'Tailwind CSS', 'Node.js'],
    metrics: [
      { value: '100k+', label: 'User Reactions Generated', description: 'High engagement rates' },
      { value: '< 200ms', label: 'Message Sync Latency', description: 'Sub-second real-time comments' },
    ],
    heroImage: '/images/projects/tnreacts.png',
    screenshots: [
      '/images/projects/tnreacts.png',
    ],
    featured: false,
    year: '2022',
    platformBadges: ['Mobile & Web', 'Real-time Streaming'],
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'mobile-engineering',
    title: 'Production Mobile App Engineering',
    tagline: 'Native 60fps performance on iOS & Android with Flutter & native bridges',
    typicalTimeline: '3 – 6 Weeks',
    focusArea: 'Cross-Platform Mobile Apps',
    deliverables: [
      'Single codebase for iOS & Android with native platform feel',
      'Biometric authentication (FaceID / Fingerprint) & OAuth SSO',
      'Payment gateways (UPI, Stripe, Razorpay, Apple Pay, Google Pay)',
      'Offline-first local caching (SQLite / Hive)',
      'Complete App Store & Google Play Store release & compliance',
    ],
    recommendedTech: ['Flutter & Dart (Cubit)', 'Kotlin & Swift Bridges', 'Firebase', 'REST APIs'],
    idealFor: 'Founders and businesses needing a dependable mobile app ready for store submission.',
  },
  {
    id: 'fintech-ecommerce',
    title: 'FinTech, Wallets & Scalable E-Commerce',
    tagline: 'Bank-grade ledgers, live trading charts, and high-conversion checkouts',
    typicalTimeline: '4 – 8 Weeks',
    focusArea: 'Mission-Critical Transaction Systems',
    deliverables: [
      'Double-entry accounting ledger & balance verification',
      'Live market feeds & WebSocket price update engines',
      'High-velocity checkout flows with instant cart drawer',
      'Automated KYC onboarding & compliance audit logging',
      'Integration with existing ERP / POS / OpenCart / WooCommerce',
    ],
    recommendedTech: ['Node.js / Express', 'Laravel REST API', 'Redis Cache', 'PostgreSQL / MySQL'],
    idealFor: 'Jewelry houses, gold trading firms, financial institutions, and multi-vendor marketplaces.',
  },
  {
    id: 'mvp-rapid-build',
    title: 'High-Velocity Full-Stack Web MVP',
    tagline: 'From product brief to live revenue-generating platform in 3 weeks',
    typicalTimeline: '2 – 4 Weeks',
    focusArea: 'Modern SaaS & Web Platforms',
    deliverables: [
      'Full-stack Next.js 15 application with Tailwind CSS & TypeScript',
      'Authentication, role-based access control (RBAC), and team workspaces',
      'Subscription billing and automated invoices via Stripe',
      'Interactive analytics dashboards & data visualization',
      'Zero-downtime deployment on Vercel / Cloud Run with CI/CD',
    ],
    recommendedTech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'PostgreSQL / Supabase'],
    idealFor: 'Early-stage startups and product teams testing new market hypotheses with speed.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'beebag-review',
    quote:
      'Mohammed built our cross-platform Flutter app and containerized AI receipt OCR engine from scratch. His state management with GetX and backend orchestration on GCP handled our merchant expansion across Malaysia with zero downtime. He is one of the most reliable and rigorous Flutter engineers I’ve worked with.',
    author: 'Bryan Yap',
    role: 'Co-Founder & CEO',
    company: 'BeeBag Environmental Initiatives (Malaysia)',
    verifiedDeliverable: 'Flutter Mobile App, AI OCR & GCP Microservices',
  },
  {
    id: 'tnreacts-review',
    quote:
      'Handling high-velocity live stream reactions without latency was our primary engineering hurdle. Mohammed engineered sub-second WebSocket synchronization between the Flutter mobile app and web platform, effortlessly handling over 100,000 live community interactions during peak sports events.',
    author: 'Karthik Narayanan',
    role: 'Head of Digital Product',
    company: 'TN Media Group',
    verifiedDeliverable: 'TNReacts Flutter Mobile & Real-time Web Platform',
  },
  {
    id: 'tamu-review',
    quote:
      'Mohammed engineered our Tamu Gold platform from the ground up. He handled the intricate balance between our Laravel backend and the Android app flawlessly. In our first year, we cleared over $12M in gold trading volume with zero ledger discrepancies. He is our trusted go-to engineer.',
    author: 'Dato’ Sri Azman',
    role: 'Managing Director',
    company: 'Tamu Gold & Bullion Malaysia',
    verifiedDeliverable: 'Tamu Gold Mobile App & Trading Portal',
  },
  {
    id: 'sms-deen-review',
    quote:
      'Our customers love the mobile jewelry catalog and monthly gold installment feature Mohammed built in Flutter. App store reviews went from 3.6 to 4.8, and our digital sales nearly tripled in 6 months. Exceptional communication and technical rigor.',
    author: 'Mohamed Deen',
    role: 'Operations Head',
    company: 'SMS Deen Jewellers',
    verifiedDeliverable: 'SMS Deen Flutter Mobile App & E-Commerce',
  },
];

export const TOOLKIT_CATEGORIES = [
  {
    name: 'Mobile Engineering',
    skills: ['Flutter (5+ Years)', 'Dart', 'Cubit & GetX', 'Kotlin (Android Native)', 'Swift (iOS Native & SSO)', 'UPI & UPI Lite', 'BBPS & PPI', 'App Store & Play Store CI/CD'],
  },
  {
    name: 'FinTech & Payments',
    skills: ['UPI Lite (Instant)', 'BBPS Utility Payments', 'PPI (Prepaid Instruments)', 'Vendor Payment Flows', 'Double-Entry Ledgers', 'Stripe & Razorpay', 'FPX Payment Gateways'],
  },
  {
    name: 'Backend & Cloud APIs',
    skills: ['Node.js & Express', '.NET Core API', 'FastAPI', 'Laravel (PHP)', 'Apigee API Gateway', 'WebSockets Streaming', 'RESTful Architectures'],
  },
  {
    name: 'Cloud, DevOps & Databases',
    skills: ['Google Cloud Platform', 'AWS (EC2, Textract)', 'Azure & Azure DevOps', 'Docker & CI/CD', 'Terraform', 'Firestore', 'MySQL', 'MongoDB'],
  },
  {
    name: 'Quality & Observability',
    skills: ['Firebase Analytics & FCM', 'SonarQube Quality Gates', 'Grafana', 'Power BI Dashboards', 'Agile / Jira', 'Atos 2x Excellence Awards'],
  },
];
