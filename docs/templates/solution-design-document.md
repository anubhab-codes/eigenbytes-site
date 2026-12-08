---
title: Solution Design Document
sidebar_position: 3
description: "A complete design narrative covering requirements, architecture, data model, interfaces, failure modes, and rollout"
---

# Solution Design Document

A solution design document is the bridge between a framed problem and a buildable system.

It answers four questions in order: what must be true, how the system is shaped, how it fails, and how it gets into production without breaking what already works.

---

## When to use it

- A change crosses multiple services, teams, or trust boundaries.
- The design must be reviewed by security, operations, or architecture governance.
- The build will take longer than a sprint.
- Someone will need to operate the system after the team that built it has moved on.

Keep it proportional. A two-service integration needs two pages, not twenty.

---

## The template

````markdown
# Solution Design: <name>

**Author:** <name>
**Reviewers:** <names>
**Status:** draft | in review | approved
**Last updated:** <date>

## 1. Summary

<Five sentences. What is being built, for whom, and why now.>

## 2. Requirements

### Functional

| ID | Requirement | Priority |
|----|-------------|----------|
| F1 |             | must     |

### Non-functional

| ID | Requirement | Target | How measured |
|----|-------------|--------|--------------|
| N1 | Availability | 99.9%  | SLO dashboard |
| N2 | Latency     | p95 < 300ms | APM |
| N3 | Recovery    | RTO 1h, RPO 15m | restore drill |

## 3. Context and constraints

<Existing systems, regulatory boundaries, team ownership, budget. Link to the Problem Framing Canvas.>

## 4. Architecture

### Component view

<Mermaid diagram or image. Name every component and its responsibility in one line.>

### Data flow

<Describe the primary path, then the secondary paths. Include identity, secrets, and audit data.>

### Trust boundaries

<List every boundary a request crosses and what authenticates it.>

## 5. Data model

<Core entities, relationships, ownership, lifecycle, retention. Include a diagram if relationships are non-trivial.>

## 6. Interfaces

| Interface | Producer | Consumer | Protocol | Auth | Contract |
|-----------|----------|----------|----------|------|----------|
|           |          |          |          |      |          |

## 7. Failure modes

| Failure | Detection | Impact | Mitigation | Recovery |
|---------|-----------|--------|------------|----------|
|         |           |        |            |          |

## 8. Security and privacy

- Authentication:
- Authorisation:
- Secrets handling:
- Audit logging:
- Data classification:
- Privacy considerations:

## 9. Operations

- Health checks:
- Metrics and alerts:
- Dashboards:
- Runbook link:
- On-call owner:

## 10. Rollout

| Phase | Scope | Entry criteria | Exit criteria | Rollback |
|-------|-------|----------------|---------------|----------|
|       |       |                |               |          |

## 11. Open questions

| Question | Owner | Needed by |
|----------|-------|-----------|
|          |       |           |

## 12. Decision log

<Link to ADRs created by this design.>
````

---

## How to fill it

Write section 7 before section 4. Teams naturally design the happy path; the failure table forces the architecture to account for the unhappy one while it is still cheap to change.

Make non-functional requirements measurable. "Secure" is not a requirement. "All privileged actions are logged with actor, target, and timestamp, retained for one year" is.

Every interface needs an owner. An interface without an owner becomes an undocumented dependency within a quarter.

---

## Worked example

**Design: entitlement risk scoring service**

- **Summary:** score access combinations for risk before review, so reviewers see the ten decisions that matter instead of four hundred rows.
- **Non-functional:** p95 scoring under 400 ms for a batch of 500 identities; daily refresh; no raw entitlement data leaves the boundary.
- **Failure mode:** scoring service unavailable → reviews fall back to the existing flat list, flagged as unscored. The review does not stop.
- **Rollout:** shadow mode for two cycles, compare scores against reviewer decisions, then enable prioritization for one business unit.
- **Operations:** a runbook covering model refresh, score drift, and fallback.

---

## Common mistakes

- Requirements written as features.
- No failure table, so every outage becomes a surprise.
- Interfaces described by tool name instead of contract.
- Rollout described as "deploy to production".
- No named operator after go-live.

---

## Related

- [Problem Framing Canvas](/templates/problem-framing-canvas)
- [Architecture Decision Record](/templates/architecture-decision-record)
- [Threat Model](/templates/threat-model)
- [Operations Runbook](/templates/operations-runbook)
