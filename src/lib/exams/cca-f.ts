import type { ExamManifest, RawExamQuestion } from './types';

/**
 * Claude Certified Architect — Foundations.
 *
 * Domain weights are taken from the exam sources: 27 / 20 / 20 / 15 are stated
 * verbatim; domain 2's 18% is inferred by subtraction and still needs
 * confirming against the official guide. `format.passingScore` and the real
 * question count/duration are not published in the sources, so examSize and
 * minutesPerQuestion follow a conventional default rather than claiming to be the
 * blueprint.
 */
export const ccaF: ExamManifest = {
  id: 'cca-f',
  code: 'CCA-F',
  vendor: 'Anthropic',
  name: 'Claude Certified Architect — Foundations',
  shortName: 'Claude Architect',
  blurb: 'Agentic architecture, tool design and MCP, Claude Code, prompting and context.',
  domains: [
    { id: 'agentic-architecture', name: 'Agentic Architecture & Orchestration', weight: 0.27, color: '#8B5CF6' },
    { id: 'tool-design-mcp', name: 'Tool Design & MCP Integration', weight: 0.18, color: '#0EA5E9' },
    { id: 'claude-code-config', name: 'Claude Code Configuration & Workflows', weight: 0.2, color: '#10B981' },
    { id: 'prompt-engineering', name: 'Prompt Engineering & Structured Output', weight: 0.2, color: '#F59E0B' },
    { id: 'context-management', name: 'Context Management & Reliability', weight: 0.15, color: '#EF4444' },
  ],
  format: { examSize: 50, minutesPerQuestion: 2 },
  loadQuestions: async () =>
    (await import('../../content/questions/cca-f.json')).default as RawExamQuestion[],
};
