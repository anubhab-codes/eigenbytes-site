export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  tags: string[];
  status: string;
  role: string;
  scope: string;
  problem: string;
  thoughtProcess: string[];
  solution: string[];
  impact: string[];
  stack: string[];
  lesson: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'microservices-identity-governance',
    title: 'Microservices-based Identity Governance',
    summary:
      'Designing an IGA solution for a global publishing enterprise using a microservices-based architecture.',
    period: '2017–2018',
    tags: ['Identity Architecture'],
    status: 'Production implementation',
    role: 'Identity architect',
    scope: 'Global publishing enterprise · workforce identity governance',
    problem:
      'A global publishing enterprise had grown its identity governance capability through a single, highly customized application. Every change to onboarding, lifecycle logic, certification, or a connector touched the same codebase, so releases were slow and tightly coupled. Regional operating models differed, but the platform forced them through one workflow. The business wanted governance that could change at the speed of the organization without another monolithic rewrite.',
    thoughtProcess: [
      'The first question was not which framework to use. It was where the real boundaries were. Identity data, lifecycle orchestration, certification, policy evaluation, and connector integration change for different reasons and at different rates. Putting them in one deployable unit was the original architectural mistake.',
      'I treated the existing platform as a system of record to integrate with, not a thing to replace in one move. A strangler approach let the new services take over one domain at a time while the old platform continued to run the parts that were not ready to move.',
      'The design also had to survive regional variation. Instead of encoding every exception in workflow code, we made policy and configuration explicit inputs to shared lifecycle services.',
    ],
    solution: [
      'Separated identity data, lifecycle orchestration, certification, policy, and connector integration into independently deployable services.',
      'Used event-driven integration so lifecycle changes could trigger downstream processes without synchronous coupling.',
      'Kept the existing governance platform as the system of record while new services took over bounded domains.',
      'Introduced shared identity and entitlement models so services did not each invent their own interpretation.',
      'Made regional policy and workflow variation configuration rather than forked code.',
    ],
    impact: [
      'Teams could release changes to one domain without coordinating a full-platform release.',
      'Lifecycle services became reusable across regions and business units.',
      'The architecture created a path to modernize the platform incrementally instead of replacing it in a single program.',
      'Ownership moved closer to the domain that understood the change.',
    ],
    stack: ['Microservices', 'Event-driven integration', 'REST APIs', 'Identity governance'],
    lesson:
      'Governance scales when the domain boundaries are explicit and the system of record is treated as a partner, not an obstacle.',
  },
  {
    slug: 'containerizing-enterprise-identity',
    title: 'Containerizing Enterprise Identity Platforms',
    summary:
      'Modernizing traditional SailPoint deployments through containerization and automated delivery.',
    period: 'Platform modernization',
    tags: ['Platform Engineering', 'Identity'],
    status: 'Production implementation',
    role: 'Platform and identity architect',
    scope: 'Enterprise identity platform · SailPoint deployment modernization',
    problem:
      'Traditional SailPoint deployments depended on hand-built servers, environment-specific configuration, and release runbooks that only a few engineers understood. Development, test, and production drifted. Upgrades were high-risk events, and recovering a failed deployment meant rebuilding from documentation rather than redeploying a known artifact.',
    thoughtProcess: [
      'Containerization is not only packaging the application. The harder problem is packaging the configuration, secrets, upgrade path, and operational knowledge around it.',
      'I separated the platform into three concerns: an immutable runtime image, externalized configuration and secrets, and a delivery pipeline that promotes the same artifact through environments.',
      'Stateful identity platforms do not behave like stateless web services. The design had to respect persistence, session handling, connector agents, and safe rollback.',
    ],
    solution: [
      'Built immutable container images for the identity platform and its supporting services.',
      'Moved environment configuration and secrets out of images into managed configuration and secret stores.',
      'Created a delivery pipeline that promotes the same artifact through development, test, and production.',
      'Defined health checks, startup ordering, persistent storage, and rollback procedures for a stateful platform.',
      'Documented the operating model so platform engineers could support the stack without relying on individual memory.',
    ],
    impact: [
      'Environment differences became visible and deliberate instead of accidental.',
      'Deployments and recoveries used the same artifact and the same procedure.',
      'Upgrades became repeatable platform operations rather than bespoke projects.',
      'The platform team gained a foundation for further automation.',
    ],
    stack: ['Containers', 'CI/CD', 'Configuration as code', 'Secrets management', 'SailPoint'],
    lesson:
      'Containerizing a platform is an operating-model change. The image is the easy part.',
  },
  {
    slug: 'industrializing-identity-engineering',
    title: 'Industrializing Identity Engineering',
    summary: 'Designing automated, governed and repeatable identity change delivery.',
    period: 'Engineering transformation',
    tags: ['DevSecOps', 'Engineering Transformation'],
    status: 'Production implementation',
    role: 'Identity engineering architect',
    scope: 'Enterprise identity engineering · delivery model',
    problem:
      'Identity change was delivered project by project. Every onboarding flow, connector, certification campaign, and access rule had its own implementation path, its own review style, and its own evidence trail. The result was inconsistent quality, slow audit preparation, and an engineering team spending too much time rebuilding the same controls.',
    thoughtProcess: [
      'The problem was not a shortage of automation tools. It was the absence of a product model for identity change. If every change is a project, every change invents its own process.',
      'I looked for the repeatable units: connector onboarding, lifecycle policy, certification definition, access model change, and environment promotion. Each needed a golden path with built-in security and evidence.',
      'Governance had to be part of the pipeline, not a separate review after delivery. That meant policy checks, automated tests, and change evidence generated by the same process that shipped the change.',
    ],
    solution: [
      'Defined golden paths for the recurring categories of identity change.',
      'Moved configuration and policy into version-controlled, reviewable artefacts.',
      'Added automated validation and security checks before deployment.',
      'Generated change evidence as a by-product of the pipeline rather than a manual audit exercise.',
      'Created reusable modules and templates so teams could start from a governed baseline.',
    ],
    impact: [
      'Identity change became more consistent across teams and platforms.',
      'Audit evidence came from the delivery process rather than a reconstruction exercise.',
      'Engineers spent less time rebuilding controls and more time on design.',
      'The organization gained a repeatable model for future identity platforms.',
    ],
    stack: ['CI/CD', 'Policy as code', 'Infrastructure as code', 'Automated testing', 'Change evidence'],
    lesson:
      'Industrialization is not more process. It is fewer, better paths that make the right thing the default.',
  },
  {
    slug: 'secure-enterprise-ai-platform',
    title: 'Architecting a Secure Enterprise AI Platform',
    summary:
      'Designing the infrastructure, identity, networking and security foundations for enterprise AI adoption.',
    period: 'Enterprise AI program',
    tags: ['AI Architecture', 'AI Security'],
    status: 'Architecture engagement',
    role: 'AI platform architect',
    scope: 'Enterprise AI platform · foundation architecture',
    problem:
      'AI adoption was happening faster than the platform could support it. Teams were connecting models, data sources, and internal tools through whatever path was available. Identity, network access, secrets, data handling, and monitoring were inconsistent. The enterprise needed an approved way to build AI systems without turning every team into a security exception.',
    thoughtProcess: [
      'The model is not the platform. The durable architecture is the control plane around the model: who can use it, what it can reach, what data it can see, how it is observed, and how access is removed.',
      'I separated the platform into a shared foundation and tenant-facing services. The foundation provides identity, networking, secrets, policy, and telemetry. Product teams consume approved patterns rather than assembling their own stack.',
      'Security had to be enforceable at the platform boundary. If every team implements its own guardrails, the enterprise has many policies and no control.',
    ],
    solution: [
      'Defined a cloud landing zone with private networking, controlled egress, and segmented environments.',
      'Established workload and agent identity as the basis for service-to-service and model access.',
      'Introduced an AI gateway pattern for model access, policy enforcement, and usage telemetry.',
      'Centralized secrets, key management, and data access controls.',
      'Provided reference patterns for retrieval, tool use, evaluation, and logging.',
      'Defined a review path for new AI use cases that reused platform controls instead of creating exceptions.',
    ],
    impact: [
      'Teams gained an approved path from experiment to enterprise deployment.',
      'Security and identity controls became platform defaults rather than per-project decisions.',
      'The enterprise could observe AI usage and enforce policy at a consistent boundary.',
      'The reference architecture created a basis for later agentic AI governance work.',
    ],
    stack: [
      'Cloud landing zone',
      'AI gateway',
      'Workload identity',
      'Private networking',
      'Policy as code',
      'Observability',
    ],
    lesson: 'An AI platform succeeds when the secure path is also the fastest path.',
  },
  {
    slug: 'agentic-ai-governance-lifecycle',
    title: 'Governance Across the Agentic AI Lifecycle',
    summary:
      'Designing a governed journey from AI use-case ideation to deployment and continuous monitoring.',
    period: 'Architecture research',
    tags: ['AI Governance', 'Platform Architecture'],
    status: 'Architecture prototype',
    role: 'AI governance architect',
    scope: 'Agentic AI lifecycle · governance control plane',
    problem:
      'Agentic systems introduce a governance problem that traditional application review was not designed for. An agent can use tools, retain memory, call other agents, and change its behavior through prompts and configuration. Ownership, permission scope, evaluation, and monitoring are often decided after the agent is already useful. Enterprises need a lifecycle that makes those decisions explicit from ideation to retirement.',
    thoughtProcess: [
      'Agent governance is not a policy document. It is a set of controls attached to lifecycle stages, with evidence at each transition.',
      'The unit of governance is not the model. It is the agent, its owner, its tools, its data boundaries, its memory, and its runtime behavior.',
      'I designed the lifecycle backwards from the questions an auditor, security team, or business owner would ask after an incident: who owns this agent, what could it do, what did it actually do, and why was that allowed?',
    ],
    solution: [
      'Defined lifecycle stages from use-case intake through design, build, evaluation, approval, deployment, monitoring, and retirement.',
      'Created an agent registry with ownership, purpose, risk tier, tool permissions, data boundaries, and model dependencies.',
      'Made agent identity and scoped tool access prerequisites for deployment.',
      'Added evaluation gates for quality, safety, and policy compliance before release.',
      'Defined runtime telemetry and review loops for behavior drift, incidents, and changes in tool or model dependencies.',
      'Connected decommissioning to credential revocation, memory disposal, and evidence retention.',
    ],
    impact: [
      'Provided a reusable governance model for agentic AI programs.',
      'Made ownership and permission scope explicit before an agent reaches production.',
      'Created a structure for continuous monitoring rather than one-time approval.',
      'Identified the control-plane capabilities an enterprise needs to operate agents at scale.',
    ],
    stack: ['Agent registry', 'Agent identity', 'Policy engine', 'Evaluation gates', 'Observability'],
    lesson: 'An agent without a lifecycle is a shadow integration with better language skills.',
  },
  {
    slug: 'continuous-compliance-graph-intelligence',
    title: 'Continuous Compliance through Graph Intelligence',
    summary:
      'Exploring how compliance graphs and agentic intelligence can move enterprises from reactive assessments towards proactive governance.',
    period: 'Applied research',
    tags: ['Applied AI', 'Security Innovation'],
    status: 'Applied research / prototype',
    role: 'Applied AI architect',
    scope: 'Compliance intelligence · graph-based assessment',
    problem:
      'Compliance is usually reconstructed after the fact. Controls, systems, identities, evidence, exceptions, and owners live in different tools, so teams assemble a point-in-time view for each assessment. By the time the report is ready, the environment has changed. The enterprise needs a model that can reason about relationships continuously rather than re-collecting documents.',
    thoughtProcess: [
      'Compliance is a graph problem before it is a reporting problem. A control is only meaningful in relation to the system it protects, the identity that exercises it, the evidence that proves it, and the owner accountable for it.',
      'I separated deterministic checks from agentic reasoning. Rules should decide what is provably true. Agents should help interpret evidence, identify gaps, and propose next actions, with citations back to the graph.',
      'The output should be an explainable finding with lineage, not a score without a reason.',
    ],
    solution: [
      'Modeled controls, systems, identities, evidence, exceptions, and ownership as a connected compliance graph.',
      'Mapped evidence to controls and systems so the same evidence could support multiple assessments.',
      'Used deterministic rules for checks that could be proven from structured data.',
      'Used agentic workflows to interpret unstructured evidence, summarize gaps, and draft remediation options.',
      'Kept human review and evidence lineage in the loop.',
      'Designed the model to support continuous assessment rather than periodic reporting.',
    ],
    impact: [
      'Demonstrated a path from document-driven assessment to graph-based, continuous compliance intelligence.',
      'Made findings explainable through evidence lineage and control relationships.',
      'Showed where deterministic checks and agentic reasoning should divide responsibility.',
      'Created a foundation for proactive governance rather than reactive reporting.',
    ],
    stack: ['Knowledge graph', 'Retrieval', 'Agentic workflows', 'Policy engine', 'Evidence lineage'],
    lesson: 'Compliance intelligence starts when evidence has a relationship to the thing it proves.',
  },
];
