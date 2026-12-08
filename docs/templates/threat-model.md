---
title: Threat Model
sidebar_position: 5
description: "Map assets, actors, trust boundaries, and abuse paths before they become incidents — with mitigations and owners"
---

# Threat Model

A threat model is a structured argument about how a system could be abused, written before an attacker proves it.

It is not a compliance artefact. It is a design review with an adversarial frame.

---

## When to use it

- A new system or trust boundary is introduced.
- A significant change alters authentication, authorisation, or data flow.
- A system begins handling regulated or high-value data.
- An incident reveals that the team's assumptions were wrong.

Run it once per major design, then update it when the design changes. A threat model that is never revisited is a historical document, not a control.

---

## The template

````markdown
# Threat Model: <name>

**Author:** <name>
**Reviewers:** <names>
**Date:** <date>
**Version:** <n>

## 1. System overview

<What the system does, who uses it, and what it connects to. Link to the design document.>

## 2. Assets

| Asset | Why it matters | Classification | Owner |
|-------|----------------|----------------|-------|
|       |                |                |       |

## 3. Actors

| Actor | Capability | Trust level | Motivation |
|-------|------------|-------------|------------|
|       |            |             |            |

## 4. Trust boundaries

| Boundary | What crosses it | Authentication | Authorisation | Logging |
|----------|-----------------|----------------|---------------|---------|
|          |                 |                |               |         |

## 5. Abuse paths

| ID | Path | Preconditions | Impact | Likelihood | Mitigation | Owner |
|----|------|---------------|--------|------------|------------|-------|
| T1 |      |               |        |            |            |       |

## 6. Identity-specific threats

- Credential theft and replay:
- Privilege escalation:
- Orphaned or unowned identities:
- Non-human identity sprawl:
- Token lifetime and rotation:
- Delegation and impersonation:
- Segregation of duties:

## 7. Detection

| Threat | Signal | Detection method | Response |
|--------|--------|------------------|----------|
|        |        |                  |          |

## 8. Accepted risks

| Risk | Why accepted | Approver | Review date |
|------|--------------|----------|-------------|
|      |              |          |             |

## 9. Actions

| Action | Threat addressed | Owner | Due |
|--------|------------------|-------|-----|
|        |                  |       |     |
````

---

## How to fill it

Draw the trust boundaries first. Most identity threats live where a request crosses from one trust level to another, not inside a single service.

Write abuse paths as sequences, not labels. "Credential theft" is a category. "A build agent's long-lived token is read from an environment variable, replayed from an external host, and used to modify pipeline definitions" is a threat.

Every mitigation needs an owner and a date. A mitigation without an owner is a wish.

---

## Worked example

**Threat: over-privileged service account in a CI pipeline**

- **Asset:** deployment credentials for production.
- **Actor:** external attacker with read access to a repository.
- **Boundary:** CI runner to cloud control plane.
- **Path:** a long-lived token is committed in a workflow file, copied by a malicious dependency, and used to deploy an unauthorised image.
- **Mitigation:** short-lived federated credentials, least-privilege deploy role, signed images, protected environments.
- **Detection:** alert on deployment from an unexpected runner or branch.
- **Owner:** platform engineering.

---

## Common mistakes

- Listing technologies instead of threats.
- Ignoring non-human identities because they have no user interface.
- Treating the threat model as a one-time gate.
- Mitigations with no owner, no date, and no test.
- Modeling only external attackers and ignoring insider and supply-chain paths.

---

## Related

- [Solution Design Document](/templates/solution-design-document)
- [Architecture Decision Record](/templates/architecture-decision-record)
- [Operations Runbook](/templates/operations-runbook)
