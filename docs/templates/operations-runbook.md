---
title: Operations Runbook
sidebar_position: 6
description: "Make a system operable: health checks, routine tasks, failure playbooks, escalation paths, and rollback steps"
---

# Operations Runbook

A system is not finished when it works. It is finished when someone else can operate it at three in the morning without calling the person who built it.

The runbook is that handover.

---

## When to use it

- Before a system goes to production.
- When ownership moves to a platform or operations team.
- After an incident where the response depended on tribal knowledge.
- When a routine task is performed differently by different people.

---

## The template

````markdown
# Runbook: <system name>

**Owner:** <team>
**On-call:** <rotation or escalation link>
**Last reviewed:** <date>
**Review cadence:** quarterly

## 1. What this system does

<Two sentences. Include the business capability, not just the technology.>

## 2. Architecture at a glance

<Diagram or link. List components, dependencies, and data stores.>

## 3. Service levels

| SLI | SLO | Measurement | Dashboard |
|-----|-----|-------------|-----------|
|     |     |             |           |

## 4. Health checks

| Check | Expected | How to run | If it fails |
|-------|----------|------------|-------------|
|       |          |            |             |

## 5. Routine operations

### Daily

- 

### Weekly

- 

### Monthly

- 

## 6. Failure playbooks

### <Failure name>

**Symptoms**

- 

**Impact**

- 

**Diagnosis**

1.
2.

**Recovery**

1.
2.

**Escalate if**

- 

### <Failure name>

<Repeat the structure.>

## 7. Rollback

| Change type | Rollback method | Time to roll back | Verification |
|-------------|-----------------|-------------------|--------------|
|             |                 |                   |              |

## 8. Access and secrets

- Who can access production:
- How access is requested:
- Secret rotation schedule:
- Break-glass procedure:

## 9. Escalation

| Level | Contact | When |
|-------|---------|------|
| L1    |         |      |
| L2    |         |      |
| L3    |         |      |

## 10. Known limitations

- 

## 11. Change log

| Date | Change | Author |
|------|--------|--------|
|      |        |        |
````

---

## How to fill it

Write the failure playbooks from real failures, not imagined ones. If the system has not failed yet, start with the failures that have happened in similar systems and mark them as hypotheses to validate.

Every diagnostic step should produce a decision. "Check the logs" is not a step. "If the error rate is above one percent and the queue depth is rising, scale the consumer and page the data team" is.

Test the runbook. Ask someone who did not write it to follow it in a staging environment. Every place they hesitate is a missing step.

---

## Worked example

**Playbook: identity sync lag**

- **Symptoms:** provisioning queue depth rising for more than ten minutes; new joiners missing from downstream applications.
- **Impact:** new starters cannot access tools on day one; leavers may retain access longer than policy allows.
- **Diagnosis:** check source connector latency, target API error rate, and queue consumer health in that order.
- **Recovery:** if the source is slow, pause the consumer and drain in order; if the target is rate-limiting, reduce concurrency and retry with backoff.
- **Escalate if:** queue depth continues rising after two recovery attempts, or a leaver's access is not revoked within the policy window.

---

## Common mistakes

- A runbook that only describes the happy path.
- No verification step after recovery.
- No named owner or review date.
- Secrets and access procedures left undocumented.
- Writing it once and never testing it.

---

## Related

- [Solution Design Document](/templates/solution-design-document)
- [Threat Model](/templates/threat-model)
- [Identity Migration Plan](/templates/identity-migration-plan)
