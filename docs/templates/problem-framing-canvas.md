---
title: Problem Framing Canvas
sidebar_position: 1
description: "Turn an ambiguous request into a bounded problem with constraints, stakeholders, success signals, and explicit non-goals"
---

# Problem Framing Canvas

Most architecture work starts with a solution already in the room: a vendor, a platform, a pattern someone saw at a conference.

The problem framing canvas slows that down by one page. It forces the request into a shape everyone can argue with before anyone starts designing.

---

## When to use it

- A stakeholder asks for "an IAM strategy" and the scope is unclear.
- Two teams believe they are solving the same problem differently.
- A program is about to spend money before success has been defined.
- You need a shared language for a discovery workshop.

Do not use it for a well-bounded change with a known owner and a known definition of done. The canvas is for ambiguity, not routine work.

---

## The template

````markdown
# Problem Framing: <name>

**Owner:** <name, role>
**Date:** <date>
**Status:** draft | reviewed | agreed

## 1. The request in one sentence

<What was asked for, in the requester's words. Do not sanitise it yet.>

## 2. The underlying problem

<What is actually going wrong? Describe the symptom, who feels it, and how often.>

## 3. Why now

<What changed? A audit finding, a merger, a migration deadline, a cost curve, an incident.>

## 4. Who is affected

| Group | What they need | What they lose today |
|-------|----------------|----------------------|
|       |                |                      |

## 5. Constraints

- Regulatory:
- Technical:
- Budget:
- Timeline:
- Organizational:

## 6. Success signals

<Observable outcomes, not deliverables. "Audit evidence is produced in under a day" beats "deliver a dashboard".>

1.
2.
3.

## 7. Non-goals

<What this work explicitly will not solve. This is the most important section.>

- 
- 

## 8. Options already considered

| Option | Why it was rejected | What would change our mind |
|--------|---------------------|----------------------------|
|        |                     |                            |

## 9. Open questions

| Question | Owner | Needed by |
|----------|-------|-----------|
|          |       |           |

## 10. Decision requested

<What must be agreed to move forward, and from whom.>
````

---

## How to fill it

Start with section 7, not section 1. Writing the non-goals first exposes whether the request is actually bounded. If nobody can agree on what is out of scope, the problem is not ready for design.

Then write section 6. If success cannot be observed, the work will be judged on opinion. Convert every success signal into something a stranger could verify.

Leave sections 4 and 5 thin until you have spoken to at least one person outside the requesting team. Constraints that only the sponsor knows are usually the ones that break the plan.

---

## Worked example

A business unit asks for "a role mining tool". The canvas reframes it:

- **Request:** buy a role mining tool.
- **Underlying problem:** 4,200 roles exist; 38 percent were used by fewer than three people in the last year; access reviews take eleven weeks.
- **Why now:** an audit finding requires defensible role ownership within two quarters.
- **Success signals:** review cycle under three weeks; every role has a named owner; orphaned roles reduced by half.
- **Non-goals:** redesigning the joiner process; replacing the IGA platform; cleaning application-level entitlements.
- **Decision requested:** approve a six-week discovery before any tool purchase.

The tool may still be the answer. But now it is one option inside a defined problem, not the starting point.

---

## Common mistakes

- Writing the solution in section 1 and calling it a problem.
- Listing success signals that are deliverables ("ship the portal").
- Leaving non-goals empty because it feels political.
- Filling the canvas alone and presenting it as agreed.

---

## Related

- [Architecture Decision Record](/templates/architecture-decision-record) — record the decision that follows.
- [Solution Design Document](/templates/solution-design-document) — design once the problem is bounded.
