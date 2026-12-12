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
  proof?: {decision: string; outcome: string};
  diagram?: string;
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
    slug: "containerizing-enterprise-identity",
    title: "Containerizing Enterprise Identity Platforms",
    summary: "How I moved SailPoint IdentityIQ onto OpenShift while accounting for shared state, background jobs and predictable peaks in demand.",
    period: "Platform modernization",
    tags: [
      "Platform Engineering",
      "Identity Governance",
    ],
    status: "Development rollout",
    role: "Platform and identity architect",
    scope: "SailPoint IdentityIQ · OpenShift deployment design and development rollout",
    proof: {
      decision: "Give web traffic, background tasks and data processing distinct resource boundaries while planning capacity around the database they depend on.",
      outcome: "The development environment gained automated deployment, scheduled scaling and a rollout runbook another engineer could follow.",
    },
    problem: "An employee requesting access and a nightly job importing thousands of accounts rely on the same identity platform. Giving the import more capacity could deplete the database connections needed by the web app. Packaging the Java runtime was only one part of moving IdentityIQ to OpenShift.",
    thoughtProcess: [
      "I mapped which data belonged in the shared database, which files needed persistent storage and which runtime components could be rebuilt from an image.",
      "I sized interactive and background workloads separately and gave data processing its own resource boundary. For predictable peaks, I could schedule pods in advance, provided the database connection budget could absorb the larger pool.",
      "I took the design through a compatibility review with SailPoint before treating the deployment pattern as repeatable.",
    ],
    solution: [
      "Used a common application runtime with separate web and task pods, an external database, persistent file storage and a separate operating boundary for import and transformation workloads.",
      "Automated deployment into development and wrote a runbook covering storage, database connectivity, startup, a representative access request and a background task.",
      "Doubled the targeted pod count for a peak window. To measure the performance effect, compare request latency, database connection use and task completion times under the same workload.",
    ],
    impact: [
      "Engineers could reproduce the development setup and identify the stage at which a rollout failed.",
      "Operators had a defined place to adjust quotas and access permissions for data processing. The shared database became an explicit part of capacity planning.",
    ],
    stack: [
      "SailPoint IdentityIQ",
      "OpenShift",
      "Container workloads",
      "CI/CD",
      "Persistent storage",
    ],
    lesson: "An extra pod is a capacity change. A shared database still determines how much additional work the platform can do.",
    diagram: `flowchart TD
    A[Reviewed release] --> B[Automated deployment]
    B --> C[IdentityIQ web pods]
    B --> D[IdentityIQ task pods]
    U[Employee requests] --> C
    subgraph App[Application namespace]
      C
      D
    end
    subgraph Data[Data processing namespace]
      E[Import and transformation jobs]
    end
    E -->|Prepared data| D
    C --> F[(Shared database)]
    D --> F
    D --> G[(Persistent file storage)]
    H[Scaling schedule] --> C`,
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
    slug: "secure-enterprise-ai-platform",
    title: "Secure Enterprise AI Platform",
    summary: "How I designed shared model access while keeping each team’s identity, data permissions and usage accountable.",
    period: "Enterprise AI program",
    tags: [
      "AI Architecture",
      "AI Security",
    ],
    status: "Architecture engagement",
    role: "AI platform architect · security design lead",
    scope: "Private Azure AI platform · prompt agents and non-regulated data in the initial scope",
    proof: {
      decision: "Authorize calls to shared models at the gateway, and authorize retrieval separately at the service that owns the data.",
      outcome: "The design gave reviewers a concrete isolation test: an approved model call can succeed while a cross-team data request is denied.",
    },
    problem: "Two teams can share a model without sharing documents. A shared endpoint simplifies onboarding, but a single caller identity makes it hard to attribute usage or enforce team-level access. A gateway log also cannot tell you which documents an agent was allowed to read.",
    thoughtProcess: [
      "I led three security design decisions: put model authorization and attribution at the shared gateway, enforce retrieval permissions at the data service, and give platform and application teams explicit ownership boundaries.",
      "I kept the initial scope to prompt agents and non-regulated data. A broader release would need a fresh review of the runtime, data flows and evidence for approval.",
      "I included both development and published runtime identities in the access review. A successful development test alone cannot establish what the deployed workload can do.",
    ],
    solution: [
      "Designed a private Azure architecture with team resources in Foundry, shared model deployments behind Azure API Management, and separate access to approved search and storage.",
      "For a model call, the runtime uses its managed identity; the gateway checks the issuer, audience and application role and records the verified caller, deployment, decision and available token usage.",
      "For retrieval, the runtime uses the required service-specific authorization. The data service enforces permissions and keeps its own access record. Private endpoints and routing limit reachable destinations.",
      "Defined shared Terraform modules for common network and gateway controls, with each team’s workload resources and permissions reviewable alongside its application release.",
    ],
    impact: [
      "An onboarding review can check that an approved model call succeeds and is attributed to the correct team.",
      "The same review can test that an unapproved model deployment is denied.",
      "Cross-team retrieval can be tested independently, even when the agent has valid model access.",
    ],
    stack: [
      "Azure Foundry",
      "Azure API Management",
      "Managed identities",
      "Private networking",
      "Terraform",
      "Usage attribution",
    ],
    lesson: "Sharing model infrastructure does not require sharing access to data.",
    diagram: `flowchart TD
    subgraph Team[Team environment]
      A[Foundry agent] --> B[Runtime managed identity]
    end
    B -->|Token for gateway| C[API Management]
    C --> D{Caller and model allowed?}
    D -->|Yes| E[Shared model deployment]
    D -->|No| F[Deny request]
    B -->|Service-specific token| G[Team search and storage]
    C --> H[Usage and decision logs]
    G --> I[Data access logs]`,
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
