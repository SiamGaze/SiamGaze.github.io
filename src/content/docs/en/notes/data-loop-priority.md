---
title: "One yardstick: does it shorten the data loop?"
description: When resources are scarce, prioritize whatever shortens scenario → data → training → validation.
sidebar:
  label: The data-loop yardstick
  order: 4
---

How do you set priorities with limited resources? I use a single yardstick: **does this shorten the data loop?**

## Four stages

Scenario → data → training → validation. Slow down any stage and the whole loop slows down.

## Sort by the yardstick

Do first:

- Simulation engine stability (one crash reruns the whole loop)
- Data pipeline automation (cleaning, formats, checklists)
- Unified evaluation (otherwise validation cannot compare)

Do later:

- Single-point metric tuning that does not affect loop speed
- New tools added to look advanced

## An example

When kicking off the data pipeline, I rejected "adopt the most advanced labeling tool first" and fixed the data lake and format alignment first. The reason is simple: without a consistent format, an advanced tool does not make the loop move.
