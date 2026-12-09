import type { Localized } from '../i18n/lang.ts';

export interface SkillGroup {
  readonly name: Localized;
  readonly items: Localized<readonly string[]>;
}

/** By group, without levels (brief: no percentage bars). */
export const skills: readonly SkillGroup[] = [
  {
    name: { fr: 'Front', en: 'Front end' },
    items: same(['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'MUI', 'React Native', 'Expo']),
  },
  {
    name: { fr: 'Back', en: 'Back end' },
    items: {
      fr: ['Node.js', 'NestJS', 'GraphQL (Apollo)', 'API REST', 'TypeORM', 'FastAPI'],
      en: ['Node.js', 'NestJS', 'GraphQL (Apollo)', 'REST APIs', 'TypeORM', 'FastAPI'],
    },
  },
  {
    name: { fr: 'Données', en: 'Data' },
    items: same(['PostgreSQL', 'Redis', 'MongoDB']),
  },
  {
    name: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    items: same(['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Azure (AKS)', 'GCP', 'ArgoCD', 'Grafana', 'Fluent Bit']),
  },
  {
    name: { fr: 'Qualité', en: 'Quality' },
    items: {
      fr: ['tests unitaires (Jest)', 'revues de code', 'pair programming'],
      en: ['unit tests (Jest)', 'code reviews', 'pair programming'],
    },
  },
  {
    // Yann's own practice; this repo shows it (CLAUDE.md, .claude/skills, CI checks).
    name: { fr: 'Ingénierie agentique', en: 'Agentic engineering' },
    items: {
      fr: ['Claude Code', 'MCP', 'règles de projet pour les agents', 'étapes de revue', 'contrôles qualité en CI'],
      en: ['Claude Code', 'MCP', 'project rules for agents', 'review steps', 'quality checks in CI'],
    },
  },
  {
    name: { fr: 'Aussi', en: 'Also' },
    items: same(['Python (PyTorch, pandas, NumPy)', 'C', 'C++']),
  },
  {
    name: { fr: 'Langues', en: 'Languages' },
    items: {
      fr: ['français (natif)', 'anglais (professionnel)'],
      en: ['French (native)', 'English (professional)'],
    },
  },
];

/** Technology names do not change between languages. */
function same(items: readonly string[]): Localized<readonly string[]> {
  return { fr: items, en: items };
}
