import type { ExamManifest, RawExamQuestion } from './types';

/**
 * Adobe AEM Sites Developer Professional. The original exam.
 *
 * The domains below are a **topical taxonomy derived from the question pool**,
 * not Adobe's published exam blueprint — we have no source for section
 * weightings. `weight` is therefore left unset on every domain, which makes
 * paper generation fall back to a uniform draw instead of inventing a
 * distribution. Add weights only if the official blueprint turns up.
 */
export const ad0e128: ExamManifest = {
  id: 'ad0-e128',
  code: 'AD0-E128',
  vendor: 'Adobe',
  name: 'Adobe Experience Manager Sites Developer Professional',
  shortName: 'AEM Sites Developer',
  blurb: 'Component development, templates, dispatcher and the AEM authoring stack.',
  domains: [
    { id: 'components-templates', name: 'Components & Templates', color: '#3B82F6' },
    { id: 'fragments', name: 'Content & Experience Fragments', color: '#84CC16' },
    { id: 'spa-headless', name: 'SPA Editor & Headless Delivery', color: '#F97316' },
    { id: 'osgi-services', name: 'OSGi & Sling Services', color: '#8B5CF6' },
    { id: 'content-jcr', name: 'Content & JCR', color: '#0EA5E9' },
    { id: 'dispatcher-caching', name: 'Dispatcher & Caching', color: '#10B981' },
    { id: 'workflows', name: 'Workflows', color: '#F59E0B' },
    { id: 'build-deploy-ops', name: 'Build, Deploy & Ops', color: '#EF4444' },
    { id: 'security-permissions', name: 'Security & Permissions', color: '#EC4899' },
    { id: 'assets-msm-i18n', name: 'Assets, MSM & i18n', color: '#14B8A6' },
    { id: 'testing-debugging', name: 'Testing & Debugging', color: '#6366F1' },
  ],
  format: { examSize: 50, minutesPerQuestion: 2 },
  loadQuestions: async () =>
    (await import('../../content/questions/ad0-e128.json')).default as RawExamQuestion[],
};
