export type JourneyItem = {
  period: string;
  org: string;
  title: string;
  description: string;
};

export const journey: JourneyItem[] = [
  {
    period: '2025–Present',
    org: 'Deloitte',
    title: 'Security architecture and AI platform leadership',
    description:
      'Security architecture, enterprise AI platforms, engineering leadership and innovation.',
  },
  {
    period: '2023–2025',
    org: 'M.Tech, AI & ML',
    title: 'Academic research connecting artificial intelligence and identity',
    description:
      'Research at the intersection of AI, biometrics and identity security, alongside enterprise architecture work.',
  },
  {
    period: '2011–2024',
    org: 'TCS',
    title: 'Enterprise identity architecture and engineering modernization',
    description:
      'Enterprise identity architecture, engineering modernization and global client engagements.',
  },
];
