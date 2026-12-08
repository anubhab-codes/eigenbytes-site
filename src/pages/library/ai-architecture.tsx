import DomainPage from '@site/src/components/DomainPage';

export default function AIArchitecture() {
  return (
    <DomainPage
      title="AI Architecture"
      description="Agentic systems, enterprise AI platforms, memory and orchestration."
      intro="AI architecture is platform architecture around probabilistic components. The work here covers the control plane, identity, data boundaries, orchestration, memory, evaluation and the lifecycle that lets an enterprise move from experiments to governed systems."
      sections={[
        {
          title: 'Architecture patterns',
          intro: 'Patterns for making AI systems operable, observable and governable.',
          links: [
            {
              title: 'Secure enterprise AI platform',
              description:
                'A foundation architecture for identity, networking, model access, policy and telemetry.',
              href: '/work/secure-enterprise-ai-platform',
              meta: 'Case study',
            },
            {
              title: 'Agentic AI governance lifecycle',
              description:
                'A lifecycle model from use-case intake through deployment, monitoring and retirement.',
              href: '/work/agentic-ai-governance-lifecycle',
              meta: 'Case study',
            },
            {
              title: 'Compliance as a graph',
              description:
                'A graph-based approach to controls, evidence and continuous assessment.',
              href: '/work/continuous-compliance-graph-intelligence',
              meta: 'Case study',
            },
          ],
        },
        {
          title: 'Design decisions',
          intro: 'Where to put deterministic boundaries around non-deterministic systems.',
          links: [
            {
              title: 'Determinism in non-deterministic systems',
              description:
                'How to separate deterministic checks from agentic reasoning without hiding accountability.',
              href: '/perspectives/determinism-in-non-deterministic-systems',
              meta: 'Perspective',
            },
            {
              title: 'Why governance is an architecture problem',
              description:
                'Why AI governance belongs in the platform, not in a review layer after delivery.',
              href: '/perspectives/why-enterprise-ai-governance-is-an-architecture-problem',
              meta: 'Perspective',
            },
            {
              title: 'Solution design document',
              description:
                'A template for moving from problem framing to an implementable architecture.',
              href: '/templates/solution-design-document',
              meta: 'Template',
            },
          ],
        },
        {
          title: 'Reference architectures',
          intro: 'Reference views for shared AI foundations and tenant-facing services.',
          links: [
            {
              title: 'Enterprise AI platform foundations',
              description:
                'A reference architecture for the shared control plane around models and agents.',
              href: '/work/secure-enterprise-ai-platform',
              meta: 'Reference architecture',
            },
            {
              title: 'Agent lifecycle control plane',
              description:
                'Registry, identity, policy, evaluation and telemetry as one governed lifecycle.',
              href: '/work/agentic-ai-governance-lifecycle',
              meta: 'Reference architecture',
            },
          ],
        },
        {
          title: 'Technical deep dives',
          intro: 'Applied research and technical notes.',
          links: [
            {
              title: 'Continuous compliance intelligence',
              description: 'Graph models, evidence lineage and agent-assisted assessment.',
              href: '/work/continuous-compliance-graph-intelligence',
              meta: 'Deep dive',
            },
            {
              title: 'Architecture beyond diagrams',
              description: 'What survives after the diagram is drawn.',
              href: '/perspectives/architecture-beyond-diagrams',
              meta: 'Perspective',
            },
          ],
        },
      ]}
    />
  );
}
