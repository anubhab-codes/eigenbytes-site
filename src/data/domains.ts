export type Domain = {
  slug: string;
  title: string;
  description: string;
  icon: string;
};

export const domains: Domain[] = [
  {
    slug: 'platform-engineering',
    title: 'Platform Engineering',
    description: 'Infrastructure, automation, containerization and engineering systems.',
    icon: 'Workflow',
  },
  {
    slug: 'identity',
    title: 'Identity',
    description: 'Identity governance, authentication, authorization and architecture.',
    icon: 'ShieldCheck',
  },
  {
    slug: 'ai-architecture',
    title: 'AI Architecture',
    description: 'Agentic systems, enterprise AI platforms, memory and orchestration.',
    icon: 'Sparkles',
  },
  {
    slug: 'ai-security',
    title: 'AI Security',
    description: 'Agent identity, governance, control planes and security architecture.',
    icon: 'ShieldAlert',
  },
];
