---
title: Why identity must be foundational to agentic AI
description: Agents act. Acting requires identity, scoped authority, and accountability. Without those, agentic AI is a set of unowned integrations with better language skills.
sidebar_label: Identity for agentic AI
---

# Why identity must be foundational to agentic AI

An agent is not a chatbot with a longer prompt. It is a system that can take actions in the world: call APIs, read data, send messages, create records, and invoke other agents.

The moment a system can act, identity becomes the first architectural question.

## The missing subject

Traditional applications have a service identity. A human user has an identity. An agent sits between the two and is often treated as neither. It may inherit a shared service account, use a static API key, or run with the permissions of whoever configured it.

That creates a governance gap. When the agent does something unexpected, there is no clear subject to investigate. The logs show a service account. The prompt shows a role. The business owner is somewhere else.

Agent identity closes that gap. Each agent should have a distinct identity, an owner, a purpose, and a bounded set of authorities. The identity should be revocable independently of the model, the prompt, or the deployment.

## Authority is not a prompt

Telling an agent not to access a system is not an access control. It is a suggestion inside a probabilistic system. The enforceable boundary is the credential and the policy attached to it.

That means tool access should be scoped to the task, not to the platform. An agent that summarizes support tickets does not need the authority to delete customer records, even if a user asks it to. The permission model should make the safe action the default and the unsafe action impossible without a separate grant.

## Memory is part of the identity boundary

Agents increasingly retain memory across sessions. Memory can contain personal data, confidential context, or instructions that influence future behaviour. It needs an owner, a retention policy, and a boundary.

The question is not only “who can read this memory?” It is also “which agent identity owns it, which sessions can write to it, and what happens when the agent is retired?” Memory without lifecycle is data without governance.

## Delegation needs a chain

Agentic systems often delegate. An orchestrator calls a specialist agent, which calls a tool. Each hop can change the authority in play.

A sound design keeps the delegation chain visible. The downstream service should know not only which agent is calling, but on whose behalf, with what scope, and under which policy. That is the difference between a controlled delegation and an authority leak.

## What good looks like

A mature agent identity model has a few properties:

- every agent has a unique identity and a named owner;
- credentials are short-lived and scoped to the task;
- tool access is enforced outside the model;
- memory has an owner, a retention rule, and a deletion path;
- delegation preserves the chain of authority;
- retirement revokes credentials, disposes of memory, and retains evidence.

None of this is exotic. It is the same discipline we apply to human and non-human identities in enterprise systems. Agentic AI does not need a new theory of identity. It needs us to apply the one we already have, before the agent is in production.
