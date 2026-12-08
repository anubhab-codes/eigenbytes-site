export type Initiative = {
  slug: string;
  title: string;
  summary: string;
  status: string;
  description: string;
  focus: string[];
};

export const initiatives: Initiative[] = [
  {
    slug: 'enterprise-ai-governance-platform',
    title: 'Enterprise AI Governance Platform',
    summary: 'Governed onboarding, deployment and monitoring of agentic AI systems.',
    status: 'In progress',
    description:
      'A platform concept for making agent governance operational rather than documentary. It brings use-case intake, agent ownership, tool permissions, evaluation, deployment approval, and runtime monitoring into one lifecycle.',
    focus: [
      'Agent registry and ownership model',
      'Scoped tool and data access',
      'Evaluation and approval gates',
      'Runtime behaviour and incident telemetry',
    ],
  },
  {
    slug: 'continuous-compliance-intelligence',
    title: 'Continuous Compliance Intelligence',
    summary: 'Graph-based compliance assessment and deterministic agentic workflows.',
    status: 'Research and prototype',
    description:
      'An exploration of compliance as a connected graph of controls, systems, identities, evidence, and owners. Deterministic checks establish what is provable; agentic workflows interpret evidence and propose next actions with lineage.',
    focus: [
      'Control, system and evidence graph',
      'Deterministic policy checks',
      'Agent-assisted evidence review',
      'Explainable findings with lineage',
    ],
  },
  {
    slug: 'engineering-labs',
    title: 'Engineering Labs',
    summary: 'Reference implementations, architectural experiments and reusable engineering components.',
    status: 'Ongoing',
    description:
      'A working space for testing architecture ideas before they become recommendations. Labs cover identity data models, platform automation, agent identity, graph analysis, and small reference implementations that make a design concrete.',
    focus: [
      'Reference implementations',
      'Architecture spikes',
      'Reusable platform components',
      'Technical notes and decision records',
    ],
  },
];
