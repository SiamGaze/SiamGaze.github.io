---
title: Data Systems for a Foundation Model
summary: From data construction to governance, the foundation for world-model research
role: Data systems engineer
year: 2025
team: Cross-team
metrics:
  - value: "16"
    label: Bi-weekly syncs in three months
  - value: "4"
    label: "Foundations: build / load / proxy / governance"
  - value: "2"
    label: Rounds of world-model design alignment
  - value: "3 mo"
    label: From kickoff to a usable foundation
stack: [Data Construction, HuggingFace, Data Governance]
order: 4
draft: false
---

## Problem

When the world-model project started, the data side was nearly empty: datasets scattered, loading slow, proxies unstable, and data assets without classification or ownership. Research needed to start a World Model survey and model-architecture work, but had no stable data input.

## Approach

### Make data movable first

Started with dataset construction and crawling, wired common datasets into one entry point, and fixed stability issues in proxies and object-storage nodes so training could fetch data without interruption.

### Then make loading fast

Prioritized high-value data in the dataloader so limited bandwidth went to what training needed most, and completed data-asset classification work so data could be used with confidence.

### Align on the technical side

Completed the World Model survey, two rounds of design discussion, and preparation of Feed Forward Model data plus model-architecture and self-supervision notes, so the data and model tracks stayed aligned.

## Results

- Data foundations went from zero to usable: construction, loading, proxy and governance.
- World-model survey and design alignment completed, providing input for the next project phase.
- Established a data-first habit: the next world-model project reused this layer directly.
