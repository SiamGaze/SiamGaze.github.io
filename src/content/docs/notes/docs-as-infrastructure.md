---
title: Documentation is infrastructure, not paperwork
description: 8 sub-docs and 30 architecture rules make onboarding and alignment possible.
sidebar:
  label: Documentation is infrastructure
  order: 2
---

The most underrated cost of a simulation platform is hand-over cost: several simulators, inconsistent data formats, and no way for a newcomer to take over.

## What to write

- A main document: platform boundary, core concepts, data flow.
- Sub-documents: inputs/outputs, failure modes, known traps per module.
- Architecture rules: which conventions must not be broken, and why.

Ours came to 8 sub-documents and 30 architecture rules. Slow to write, but it made cross-team alignment and onboarding cheaper.

## How to judge

More documentation is not better. One test: **can someone who was not involved run a minimal flow end to end, using only the docs?** If yes, it is infrastructure. If not, it is paperwork.
