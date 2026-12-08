import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  perspectives: [
    {
      type: 'category',
      label: 'Architecture Perspectives',
      collapsed: false,
      items: [
        'index',
        'why-enterprise-ai-governance-is-an-architecture-problem',
        'why-identity-must-be-foundational-to-agentic-ai',
        'architecture-beyond-diagrams',
        'determinism-in-non-deterministic-systems',
        'from-compliance-reporting-to-compliance-intelligence',
      ],
    },
  ],
};

export default sidebars;
