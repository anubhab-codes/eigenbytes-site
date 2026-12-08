import DomainPage from '@site/src/components/DomainPage';

export default function PlatformEngineering() {
  return (
    <DomainPage
      title="Platform Engineering"
      description="Infrastructure, automation, containerization and engineering systems."
      intro="Platform engineering is how architecture becomes an operating capability. The work here covers the foundations teams build on: servers, networks, containers, Kubernetes, delivery pipelines, GitOps and infrastructure as code."
      sections={[
        {
          title: 'Architecture patterns',
          intro: 'Reusable structures for running and changing production systems.',
          links: [
            {
              title: 'Production server foundations',
              description:
                'The Linux server model, access boundaries and network layer that everything else depends on.',
              href: '/engineering/devops/foundations',
              meta: 'Foundations',
            },
            {
              title: 'Containerized workloads',
              description:
                'How applications are packaged, isolated and run as portable production units.',
              href: '/engineering/devops/containers',
              meta: 'Containers',
            },
            {
              title: 'Kubernetes as a platform',
              description:
                'Cluster architecture, workload design, networking, configuration, storage and reliability.',
              href: '/engineering/devops/kubernetes',
              meta: 'Kubernetes',
            },
          ],
        },
        {
          title: 'Design decisions',
          intro: 'The trade-offs behind a delivery model that teams can actually operate.',
          links: [
            {
              title: 'CI/CD and delivery pipelines',
              description:
                'How change moves from commit to production with repeatable validation and release control.',
              href: '/engineering/devops/platform-engineering',
              meta: 'Delivery',
            },
            {
              title: 'Source control and review',
              description:
                'Git models and GitHub workflows that keep change reviewable as teams grow.',
              href: '/engineering/devops/source-control',
              meta: 'Change management',
            },
            {
              title: 'Production architecture reference',
              description:
                'A reference view of how the platform layers fit together in production.',
              href: '/engineering/devops/reference',
              meta: 'Reference',
            },
          ],
        },
        {
          title: 'Reference architectures',
          intro: 'Starting points for platform design, not finished blueprints.',
          links: [
            {
              title: 'Production architecture',
              description:
                'A layered reference for compute, networking, delivery and observability.',
              href: '/engineering/devops/reference/production-architecture',
              meta: 'Reference architecture',
            },
            {
              title: 'Kubernetes operations',
              description:
                'Operating model for upgrades, capacity, troubleshooting and day-two concerns.',
              href: '/engineering/devops/kubernetes',
              meta: 'Operations',
            },
          ],
        },
        {
          title: 'Technical deep dives',
          intro: 'Implementation-level notes that support the architecture.',
          links: [
            {
              title: 'Linux and networking deep dives',
              description: 'The primitives behind reliable platform operations.',
              href: '/engineering/devops/foundations',
              meta: 'Deep dive',
            },
            {
              title: 'GitOps, Helm and Terraform',
              description:
                'Declarative delivery and infrastructure patterns for repeatable environments.',
              href: '/engineering/devops/platform-engineering',
              meta: 'Deep dive',
            },
            {
              title: 'Production container practices',
              description: 'Image design, runtime configuration and operational boundaries.',
              href: '/engineering/devops/containers',
              meta: 'Deep dive',
            },
          ],
        },
      ]}
    />
  );
}
