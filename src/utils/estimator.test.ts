import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProjectEstimate,
  validateInquiryForm,
  filterProjects,
} from './estimator';
import { Project } from '../types';

test('calculateProjectEstimate computes baseline mobile weeks and costs', () => {
  const result = calculateProjectEstimate({
    platform: 'mobile',
    selectedModules: [],
    timelinePreference: 'standard',
  });

  assert.equal(result.estimatedWeeks, 3);
  assert.equal(result.estimatedCostRange.minUsd, 3500);
  assert.ok(result.estimatedCostRange.maxUsd > result.estimatedCostRange.minUsd);
  assert.equal(result.complexityRating, 'Moderate');
  assert.ok(result.recommendedStack.mobile.length > 0);
});

test('calculateProjectEstimate scales with selected fintech modules', () => {
  const result = calculateProjectEstimate({
    platform: 'fintech-superapp',
    selectedModules: ['auth_sso', 'fintech_wallet', 'payment_gateways'],
    timelinePreference: 'standard',
  });

  // Base 5 + auth (1) + wallet (3) + payments (2) = 11 weeks
  assert.equal(result.estimatedWeeks, 11);
  assert.equal(result.complexityRating, 'Enterprise Scale');
  assert.ok(result.recommendedStack.mobile.some((t) => t.includes('Flutter')));
  assert.ok(result.recommendedStack.backend.some((t) => t.includes('Laravel')));
});

test('calculateProjectEstimate handles accelerated timeline preference', () => {
  const standard = calculateProjectEstimate({
    platform: 'web',
    selectedModules: ['admin_cms'],
    timelinePreference: 'standard',
  });

  const accelerated = calculateProjectEstimate({
    platform: 'web',
    selectedModules: ['admin_cms'],
    timelinePreference: 'accelerated',
  });

  assert.ok(accelerated.estimatedWeeks <= standard.estimatedWeeks);
  assert.ok(accelerated.estimatedCostRange.minUsd >= standard.estimatedCostRange.minUsd);
});

test('validateInquiryForm validates required fields correctly', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    email: 'not-an-email',
    projectType: 'Mobile App',
    budgetRange: '$5k - $10k',
    message: 'short',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    name: 'Sarah Connor',
    email: 'sarah@skynet-solutions.com',
    projectType: 'FinTech Platform',
    budgetRange: '$10k - $25k',
    message: 'We need a robust gold trading mobile app and web portal built with Flutter and Node.js.',
  });

  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('filterProjects filters by category and search term correctly', () => {
  const mockProjects: Project[] = [
    {
      id: 'p1',
      title: 'Tamu Gold',
      subtitle: 'Gold Trading App',
      clientName: 'Tamu Gold Malaysia',
      category: 'fintech',
      categoryLabel: 'Fintech & Mobile',
      shortDesc: 'A premier gold trading platform',
      fullDesc: '',
      challenge: '',
      solution: '',
      technologies: ['Flutter', 'Laravel', 'React'],
      metrics: [],
      heroImage: '',
      screenshots: [],
      featured: true,
      year: '2024',
      platformBadges: ['Mobile', 'Web'],
    },
    {
      id: 'p2',
      title: 'Thursday Clothing',
      subtitle: 'Modern Storefront',
      clientName: 'Thursday Apparel',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce',
      shortDesc: 'Fast fashion storefront',
      fullDesc: '',
      challenge: '',
      solution: '',
      technologies: ['Next.js', 'Tailwind CSS'],
      metrics: [],
      heroImage: '',
      screenshots: [],
      featured: false,
      year: '2023',
      platformBadges: ['Web'],
    },
  ];

  const fintechOnly = filterProjects(mockProjects, 'fintech');
  assert.equal(fintechOnly.length, 1);
  assert.equal(fintechOnly[0].id, 'p1');

  const searchFlutter = filterProjects(mockProjects, 'all', 'Flutter');
  assert.equal(searchFlutter.length, 1);
  assert.equal(searchFlutter[0].title, 'Tamu Gold');

  const searchNonExistent = filterProjects(mockProjects, 'all', 'BlockchainNonExistent');
  assert.equal(searchNonExistent.length, 0);
});
