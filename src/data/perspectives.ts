export type Perspective = {
  slug: string;
  title: string;
  description: string;
  readTime: string;
};

export const perspectives: Perspective[] = [
  {
    slug: 'why-enterprise-ai-governance-is-an-architecture-problem',
    title: 'Why enterprise AI governance is an architecture problem',
    description:
      'Governance fails when it is a review layer bolted onto delivery. It works when ownership, identity, permissions, evidence, and monitoring are designed into the platform.',
    readTime: '6 min read',
  },
  {
    slug: 'why-identity-must-be-foundational-to-agentic-ai',
    title: 'Why identity must be foundational to agentic AI',
    description:
      'Agents act. Acting requires identity, scoped authority, and accountability. Without those, agentic AI is a set of unowned integrations with better language skills.',
    readTime: '5 min read',
  },
  {
    slug: 'architecture-beyond-diagrams',
    title: 'Architecture beyond diagrams',
    description:
      'A diagram is a communication tool, not the architecture. The architecture is the set of decisions, constraints, and trade-offs that survive contact with delivery.',
    readTime: '5 min read',
  },
  {
    slug: 'determinism-in-non-deterministic-systems',
    title: 'Determinism in non-deterministic systems',
    description:
      'Agentic systems need deterministic boundaries around non-deterministic reasoning. The design question is where to put the boundary, not whether to have one.',
    readTime: '6 min read',
  },
  {
    slug: 'from-compliance-reporting-to-compliance-intelligence',
    title: 'From compliance reporting to compliance intelligence',
    description:
      'Periodic reporting reconstructs the past. A connected compliance model can reason about the present and surface what needs attention next.',
    readTime: '6 min read',
  },
];
