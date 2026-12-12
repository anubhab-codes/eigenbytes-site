type Initiative = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  problem: string;
  decision: string;
  design: string;
  stage: string;
  next: string;
  diagram: string;
  requestExample?: string;
};

export const initiatives: Initiative[] = [
  {
    slug: "orchestra",
    title: "Orchestra",
    status: "Working prototype",
    summary: "Connects an approved AI use case to the agents actually running in Azure.",
    problem: "An operator discovers a second agent in the same cloud project. The cloud inventory shows that it exists; the approval record shows what the team intended to build. On their own, neither source explains the discrepancy.",
    decision: "I made the use case the starting point. It can have several agents, each with its own identity, tools and deployment history. Keeping the owner, design and approval together gives operators a record to compare with what cloud discovery finds.",
    design: "Use-case owners record the purpose and data sources. Cloud, data, budget and compliance reviewers see the decisions they own. The approved design becomes the reference for onboarding and monitoring. If discovery finds an unmatched resource, the operator checks its project, identity and activity and asks the owner about a missing link or unreviewed change.",
    stage: "I deployed a working prototype with single sign-on, Azure integration, inventory views, compliance assessments and monitoring. The demo mixes cloud data with sample scenarios so reviewers can explore an approved deployment and an unexpected discovery.",
    next: "Connect approval to a deployment pipeline in a separate repository and capture resource identifiers automatically, so a running agent can be traced to the change that created it.",
    diagram: `flowchart TD
    A[Describe the use case] --> B[Choose data, models and tools]
    B --> C[Review risk, ownership and budget]
    C -->|Changes requested| B
    C -->|Approved| D[Onboard the workload]
    D --> E[Compare inventory with approvals]
    F[Cloud discovery] --> E
    E -->|Matched| G[Monitor usage and failures]
    E -->|Unmatched| H[Investigate ownership]
    H -->|Design changed| B`,
  },
  {
    slug: "nexus-protocol",
    title: "Nexus Protocol",
    status: "Architecture concept",
    summary: "Explores how agents can request enterprise actions without holding downstream credentials.",
    problem: "An agent may call a model as itself, read a ticket on behalf of a user and query another service under a different identity. Implementing each provider’s authentication inside every agent duplicates the work and puts credentials in processes that also handle model-generated instructions.",
    decision: "Separate requests made as the agent from requests made on behalf of a person. If delegated access fails, stop the request. Falling back to a broader service account could reveal a ticket the user cannot see.",
    design: "The agent submits a connection reference and an action to an identity-aware proxy. The Nexus Authority checks the authenticated caller, user context and action, then issues scoped, short-lived permission. The proxy resolves the approved destination and handles the downstream token. The connection identifier grants no access on its own.",
    stage: "This is a proposed design. It would let operators review which actions a connection permits and change provider authentication without changing how agents submit requests.",
    next: "Prototype a delegated ticket read and an agent-only model call. Verify that a denied user stays denied, that the proxy cannot be bypassed, and that downstream credentials stay out of responses and logs. Measure the revocation delay when a provider token is already active.",
    diagram: `sequenceDiagram
    participant A as Agent
    participant P as Nexus proxy
    participant N as Nexus Authority
    participant I as Identity provider
    participant T as Ticket service
    A->>P: Read ticket using connection ID
    P->>N: Check caller, user context and action
    alt Authorised
        N-->>P: Return scoped, time-limited permission
        P->>I: Request delegated token
        I-->>P: Return token for ticket service
        P->>T: Read ticket with delegated token
        T-->>P: Return result or deny access
        P-->>A: Return filtered result or denial
    else Denied
        N-->>P: Reject action
        P-->>A: Return denial
    end`,
    requestExample: `{
  "connectionId": "cn_7f42",
  "action": "ticket.read",
  "input": { "ticketId": "DEMO-104" }
}`,
  },
];
