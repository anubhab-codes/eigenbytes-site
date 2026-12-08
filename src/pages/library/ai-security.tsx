import DomainPage from '@site/src/components/DomainPage';

export default function AISecurity() {
  return (
    <DomainPage
      title="AI Security"
      description="Agent identity, governance, control planes and security architecture."
      intro="AI security is not a model feature. It is the architecture that decides who an agent is, what it can reach, what it can remember, what it can change and how its behaviour is observed. The work here covers agent identity, control planes, policy and governance across the lifecycle."
      sections={[
        {
          title: 'Architecture patterns',
          intro: 'Security patterns for agents that act on enterprise systems.',
          links: [
            {
              title: 'Agent identity and scoped authority',
              description:
                'Why agents need an identity, an owner and a bounded permission set before they can act.',
              href: '/perspectives/why-identity-must-be-foundational-to-agentic-ai',
              meta: 'Perspective',
            },
            {
              title: 'Secure enterprise AI platform',
              description:
                'A platform boundary for model access, private networking, secrets and policy enforcement.',
              href: '/work/secure-enterprise-ai-platform',
              meta: 'Case study',
            },
            {
              title: 'Governance across the agent lifecycle',
              description: 'Controls and evidence at every transition from ideation to retirement.',
              href: '/work/agentic-ai-governance-lifecycle',
              meta: 'Case study',
            },
          ],
        },
        {
          title: 'Design decisions',
          intro: 'Security trade-offs that shape whether AI can be adopted safely.',
          links: [
            {
              title: 'Why enterprise AI governance is an architecture problem',
              description:
                'The control plane, ownership and evidence decisions that determine whether governance works.',
              href: '/perspectives/why-enterprise-ai-governance-is-an-architecture-problem',
              meta: 'Perspective',
            },
            {
              title: 'Determinism in non-deterministic systems',
              description:
                'Where to place deterministic checks so agent behaviour remains reviewable.',
              href: '/perspectives/determinism-in-non-deterministic-systems',
              meta: 'Perspective',
            },
            {
              title: 'Threat model',
              description: 'A structured template for trust boundaries, threats and mitigations.',
              href: '/templates/threat-model',
              meta: 'Template',
            },
          ],
        },
        {
          title: 'Reference architectures',
          intro: 'Reference patterns for AI security controls and evidence.',
          links: [
            {
              title: 'AI platform control boundary',
              description:
                'A reference for identity, network, secrets, policy and telemetry around AI workloads.',
              href: '/work/secure-enterprise-ai-platform',
              meta: 'Reference architecture',
            },
            {
              title: 'Compliance intelligence graph',
              description:
                'A reference model for connecting controls, systems, evidence and owners.',
              href: '/work/continuous-compliance-graph-intelligence',
              meta: 'Reference architecture',
            },
          ],
        },
        {
          title: 'Technical deep dives',
          intro: 'Research and detailed notes on AI security architecture.',
          links: [
            {
              title: 'From compliance reporting to compliance intelligence',
              description:
                'Why continuous, graph-based assessment changes the security operating model.',
              href: '/perspectives/from-compliance-reporting-to-compliance-intelligence',
              meta: 'Perspective',
            },
            {
              title: 'Continuous compliance through graph intelligence',
              description:
                'Applied research on deterministic checks and agentic evidence review.',
              href: '/work/continuous-compliance-graph-intelligence',
              meta: 'Research',
            },
          ],
        },
      ]}
    />
  );
}
