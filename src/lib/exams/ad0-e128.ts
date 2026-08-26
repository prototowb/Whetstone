import type { ExamManifest, RawExamQuestion } from './types';

/**
 * Adobe AEM Sites Developer Professional. The original exam.
 *
 * Its 225 questions are untagged, so the pool is a single `general` domain —
 * weighted generation is a no-op here until the pool is categorised.
 */
export const ad0e128: ExamManifest = {
  id: 'ad0-e128',
  code: 'AD0-E128',
  vendor: 'Adobe',
  name: 'Adobe Experience Manager Sites Developer Professional',
  shortName: 'AEM Sites Developer',
  blurb: 'Component development, templates, dispatcher and the AEM authoring stack.',
  domains: [{ id: 'general', name: 'General', weight: 1, color: '#3B82F6' }],
  format: { examSize: 50, minutesPerQuestion: 2 },
  loadQuestions: async () =>
    (await import('../../content/questions/ad0-e128.json')).default as RawExamQuestion[],
};
