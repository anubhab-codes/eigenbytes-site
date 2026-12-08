export type LibraryTrack = {
  title: string;
  description: string;
  href: string;
  count: string;
  label: string;
  icon: string;
};

export const libraryTracks: LibraryTrack[] = [
  {
    title: 'Foundations',
    description: 'How production servers actually work — the OS, access model, and network layer.',
    href: '/engineering/devops/foundations',
    count: '3 docs',
    label: 'Phase 01',
    icon: 'Server',
  },
  {
    title: 'Source Control',
    description: 'How teams manage change with Git and GitHub workflows that scale.',
    href: '/engineering/devops/source-control',
    count: '2 docs',
    label: 'Phase 02',
    icon: 'GitBranch',
  },
  {
    title: 'Containers',
    description: 'How applications are packaged, isolated, and run in production.',
    href: '/engineering/devops/containers',
    count: '2 docs',
    label: 'Phase 03',
    icon: 'Box',
  },
  {
    title: 'Kubernetes',
    description: 'How containers run at scale — architecture, workloads, networking, and operations.',
    href: '/engineering/devops/kubernetes',
    count: '7 docs',
    label: 'Phase 04',
    icon: 'Boxes',
  },
  {
    title: 'Platform Engineering',
    description: 'CI/CD, GitOps, Helm, and Terraform for teams that ship continuously.',
    href: '/engineering/devops/platform-engineering',
    count: '6 docs',
    label: 'Phase 05',
    icon: 'Workflow',
  },
  {
    title: 'Reference & Cheatsheets',
    description: 'Production architecture diagrams, a troubleshooting playbook, and fast lookup sheets.',
    href: '/engineering/devops/reference',
    count: '9 docs',
    label: 'Reference',
    icon: 'BookMarked',
  },
  {
    title: 'Technical Papers',
    description: 'Long-form research on continuous authentication, identity security, and applied AI.',
    href: '/publications/technical-papers',
    count: '9 parts',
    label: 'Publications',
    icon: 'FileText',
  },
  {
    title: 'Templates & Playbooks',
    description: 'Reusable artefacts for framing problems, recording decisions, and running migrations.',
    href: '/templates',
    count: '6 templates',
    label: 'Practice',
    icon: 'LayoutTemplate',
  },
];
