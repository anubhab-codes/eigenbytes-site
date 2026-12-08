---
title: Identity Migration Plan
sidebar_position: 4
description: "Sequence a migration from current to target state with waves, dependencies, rollback gates, and cutover criteria"
---

# Identity Migration Plan

Identity migrations fail less often because of technology than because of sequencing.

A platform can be configured correctly and still cause an outage if the wrong population moves in the wrong order, or if rollback was assumed rather than designed.

---

## When to use it

- Moving from one IGA, directory, or authentication platform to another.
- Consolidating identity stores after an acquisition.
- Introducing non-human identity governance into an existing estate.
- Changing the joiner, mover, or leaver process across systems.

---

## The template

````markdown
# Identity Migration Plan: <name>

**Owner:** <name, role>
**Sponsor:** <name>
**Status:** draft | approved | in flight | complete
**Target cutover:** <date>

## 1. Scope

**In scope**

- Identity types:
- Applications:
- Regions:
- Lifecycle events:

**Out of scope**

- 

## 2. Current state

| Capability | Today | Owner | Known issues |
|------------|-------|-------|--------------|
|            |       |       |              |

## 3. Target state

<Link to the Solution Design Document and relevant ADRs.>

## 4. Migration principles

- Prefer reversible waves over one cutover.
- Migrate the least risky population first.
- Never migrate identity and access in the same wave.
- Every wave has a named rollback owner.

## 5. Waves

| Wave | Population | Systems | Entry criteria | Exit criteria | Rollback | Owner |
|------|------------|---------|----------------|---------------|----------|-------|
| 0    | Shadow     |         |                |               |          |       |
| 1    |            |         |                |               |          |       |
| 2    |            |         |                |               |          |       |

## 6. Dependencies

| Dependency | Type | Owner | Needed by | Status |
|------------|------|-------|-----------|--------|
|            |      |       |           |        |

## 7. Data reconciliation

| Check | Source of truth | Frequency | Tolerance | Action on breach |
|-------|-----------------|-----------|-----------|------------------|
|       |                 |           |           |                  |

## 8. Cutover runbook

1. Freeze window:
2. Pre-checks:
3. Execution steps:
4. Verification:
5. Communication:
6. Rollback trigger:
7. Rollback steps:

## 9. Communications

| Audience | Message | Channel | Timing | Owner |
|----------|---------|---------|--------|-------|
|          |         |         |        |       |

## 10. Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|------|------------|--------|------------|-------|
|      |            |        |            |       |

## 11. Post-migration

- Decommission criteria:
- Hypercare period:
- Ownership handover:
- Lessons learned date:
````

---

## How to fill it

Define wave zero first. It is the shadow or pilot wave where you prove reconciliation without changing anyone's access. If wave zero cannot be defined, the migration is not ready to plan.

For every wave, write the rollback before the execution steps. A rollback plan invented during an incident is not a plan.

Reconciliation needs a tolerance. "Data looks correct" is not a check. "Orphaned accounts below 0.1 percent for three consecutive days" is.

---

## Worked example

**Migration: 120,000 non-human identities into governed lifecycle**

- **Wave 0:** read-only inventory, reconcile against CMDB and cloud IAM. No changes.
- **Wave 1:** low-risk service accounts with named owners in one region.
- **Wave 2:** remaining owned accounts, grouped by application tier.
- **Wave 3:** orphaned accounts — quarantine, then decommission.
- **Rollback:** the source system remains authoritative until the exit criteria for a wave are met for five business days.
- **Tolerance:** unowned accounts must fall below one percent before wave 3 begins.

---

## Common mistakes

- Migrating humans and machines in the same wave.
- No shadow phase, so the first feedback arrives in production.
- Treating reconciliation as a one-off report.
- Rollback that depends on a system already decommissioned.
- No communication plan for the people whose access is changing.

---

## Related

- [Solution Design Document](/templates/solution-design-document)
- [Operations Runbook](/templates/operations-runbook)
- [Threat Model](/templates/threat-model)
