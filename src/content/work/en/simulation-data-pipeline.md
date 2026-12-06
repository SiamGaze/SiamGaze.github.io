---
title: Simulation Platform & Data Pipeline (0→1)
summary: Platform rebuild and pipeline kickoff, with documentation first
role: Simulation platform / data pipeline lead
year: 2026
team: Cross-team
metrics:
  - value: "8 docs"
    label: Simulation docs, 30 architecture rules
  - value: "267"
    label: Real-to-Sim projects surveyed
  - value: "7 / 13"
    label: Value-chain layers / chapters in the sim survey
  - value: "3"
    label: Pipeline version cycles, review through kickoff
stack: [Isaac Sim, RoboTwin, Data Lake]
order: 2
draft: false
---

## Problem

When I moved into embodied AI, the simulation stack was fragmented: several simulators, inconsistent data formats, and no way for a newcomer to take over. The data pipeline had no real project behind it — collection, synthesis and evaluation each did their own thing, and nobody owned the output.

## Approach

### Review and select before rebuilding

Ran the review and deployment plan for the simulation platform rebuild, integrated an open-source simulator into the backend, unified the data-generation format, and validated key steps such as trajectory extraction with quantitative evaluation.

### Documentation before code

Wrote the simulation platform documentation set v2.1: one main doc plus 8 sub-docs and 30 architecture rules. It is what makes onboarding and cross-team alignment possible.

### Surveys to justify choices

Surveyed 267 Real-to-Sim projects and mapped the robot-simulation value chain in 7 layers and 13 chapters, so technical choices rest on evidence rather than intuition.

### Kick off the data pipeline

Led the pipeline from requirements review to kickoff: data-lake design, training-data checklist alignment, and version cadence. The pipeline answers: where data comes from, how it is cleaned, and who signs off.

## Results

- The simulation stack consolidated from scattered tools into a maintainable platform with one data format.
- The documentation set became team infrastructure: 8 sub-docs and 30 architecture rules covering onboarding and cross-team work.
- The data pipeline completed kickoff and foundation design, ready for versioned iteration.
