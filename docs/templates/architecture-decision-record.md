---
title: Architecture Decision Record
sidebar_position: 2
description: "Capture one decision, the options considered, the trade-off accepted, and the consequences the team must live with"
---

# Architecture Decision Record

An ADR is a short, permanent record of one decision.

It is not a design document. It is not a meeting note. It is the answer to a single question: **why is the system shaped this way, and what did we give up to get here?**

---

## When to use it

- A choice is hard to reverse.
- A choice affects more than one team.
- A reasonable person could have chosen differently.
- You expect to be asked "why did you do it this way?" in six months.

Do not write an ADR for reversible, local choices. If undoing it takes an afternoon, it does not need a record.

---

## The template

````markdown
# ADR-<number>: <short decision title>

- **Status:** proposed | accepted | superseded | deprecated
- **Date:** <YYYY-MM-DD>
- **Deciders:** <names and roles>
- **Consulted:** <names>
- **Supersedes:** <ADR link, if any>

## Context

<The forces at play: requirements, constraints, incidents, deadlines. Two paragraphs maximum.>

## Decision

<One paragraph, active voice. "We will ..." Not "it was decided that ...".>

## Options considered

### Option A — <name>

- **What it is:**
- **Strengths:**
- **Weaknesses:**
- **Cost of reversal:**

### Option B — <name>

- **What it is:**
- **Strengths:**
- **Weaknesses:**
- **Cost of reversal:**

### Option C — <name>

- **What it is:**
- **Strengths:**
- **Weaknesses:**
- **Cost of reversal:**

## Why this option

<The deciding criteria, ranked. Be explicit about what mattered more.>

## Consequences

**Positive**

- 

**Negative**

- 

**Neutral**

- 

## Follow-up actions

| Action | Owner | Due |
|--------|-------|-----|
|        |       |     |

## Review date

<When this decision should be revisited, and what signal would trigger an earlier review.>
````

---

## How to fill it

Write the context before the decision. If the context is thin, the decision will look arbitrary even when it was correct.

Rank the criteria explicitly. "We chose B because latency mattered more than operational simplicity" is useful. "B was the best option" is not.

Always include the negative consequences. An ADR with no downsides is a sales document.

---

## Worked example

**ADR-014: Model non-human identities in a separate graph store**

- **Context:** Service accounts outnumber human identities four to one. The IGA platform stores them as a flat attribute, so ownership and lifecycle cannot be queried without full exports.
- **Decision:** We will maintain a dedicated identity graph for non-human identities, synchronised from the IGA platform and the cloud providers.
- **Why:** Query latency for ownership analysis drops from hours to seconds; the graph supports impact analysis that the platform cannot express.
- **Negative consequences:** a second source of truth to reconcile; new operational runbook; eventual consistency between systems.
- **Review date:** after the first two migration waves, or if reconciliation drift exceeds the agreed threshold.

---

## Common mistakes

- Recording a decision that was already implemented without review.
- Writing a design document and calling it an ADR.
- Hiding the rejected options because they lost.
- Never superseding old ADRs, so the record becomes fiction.

---

## Related

- [Problem Framing Canvas](/templates/problem-framing-canvas) — bound the problem first.
- [Solution Design Document](/templates/solution-design-document) — the ADR records one choice inside a larger design.
