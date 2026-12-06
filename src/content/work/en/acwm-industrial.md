---
title: Action-Conditioned World Models in an Industrial Setting
summary: Model port + multi-robot trajectory plan, from requirements to design
role: Tech lead
year: 2026
team: Cross-functional
metrics:
  - value: "Phase A"
    label: Action-conditioned world model ported
  - value: "SRS/HLD"
    label: Full document set for the industrial scenario
  - value: "LLM orchestration"
    label: Multi-robot trajectory plan v1.0
  - value: "Data pyramid"
    label: Embodied data system design
stack: [Isaac Sim, World Models, LLM Orchestration]
order: 3
draft: false
---

## Problem

Trajectory generation for industrial welding has two hard constraints: the combinatorial space of multi-robot trajectories makes hard-coded logic unmaintainable, and data had no shared system — collection, synthesis and training-data checklists were separate. Meanwhile the action-conditioned world model had to move from research code to a runnable training loop.

## Approach

### Port the model, then make the loop runnable

Ported the action-conditioned world model (Phase A) and engineered the training loop: explicit inputs/outputs, data formats and evaluation checkpoints, captured in a design handbook that keeps evolving.

### Use an LLM for trajectory orchestration

Hard-coded multi-robot welding trajectories do not scale. The design uses an LLM for task decomposition and parameter generation, with humans owning boundaries and validation; it produced plan v1.0 plus the full SRS/HLD documentation.

### Design the data system in parallel

Designed the embodied data pipeline, the data pyramid and a physics-realistic data-generation engine, and aligned the training-data checklist so "where does data come from" has an answer.

## Results

- The action-conditioned world model is ported and running in an iterable training loop, with a living engineering handbook.
- The industrial welding scenario moved from requirements to design: multi-robot + LLM orchestration v1.0 and a full SRS/HLD set.
- The embodied data system took shape: pipeline, data pyramid and generation engine.
