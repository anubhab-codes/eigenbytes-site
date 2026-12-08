export type Template = {
  title: string;
  description: string;
  href: string;
  tag: string;
  icon: string;
};

export const templates: Template[] = [
  {
    title: 'Problem Framing Canvas',
    description:
      'Turn an ambiguous request into a bounded problem: context, constraints, stakeholders, success signals, and non-goals.',
    href: '/templates/problem-framing-canvas',
    tag: 'Discovery',
    icon: 'Compass',
  },
  {
    title: 'Architecture Decision Record',
    description:
      'Capture one decision, the options considered, the trade-off accepted, and the consequences the team must live with.',
    href: '/templates/architecture-decision-record',
    tag: 'Decision',
    icon: 'Scale',
  },
  {
    title: 'Solution Design Document',
    description:
      'A complete design narrative: requirements, architecture, data model, interfaces, failure modes, and rollout.',
    href: '/templates/solution-design-document',
    tag: 'Design',
    icon: 'DraftingCompass',
  },
  {
    title: 'Identity Migration Plan',
    description:
      'Sequence a migration from current to target state with waves, dependencies, rollback gates, and cutover criteria.',
    href: '/templates/identity-migration-plan',
    tag: 'Migration',
    icon: 'Route',
  },
  {
    title: 'Threat Model',
    description:
      'Map assets, actors, trust boundaries, and abuse paths before they become incidents — with mitigations and owners.',
    href: '/templates/threat-model',
    tag: 'Security',
    icon: 'ShieldAlert',
  },
  {
    title: 'Operations Runbook',
    description:
      'Make a system operable: health checks, routine tasks, failure playbooks, escalation paths, and rollback steps.',
    href: '/templates/operations-runbook',
    tag: 'Operations',
    icon: 'SquareTerminal',
  },
];
