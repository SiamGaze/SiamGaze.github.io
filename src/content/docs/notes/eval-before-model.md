---
title: Define evaluation before chasing model gains
description: Decide how to measure first; align external benchmarks and keep internal metrics reproducible.
sidebar:
  label: Evaluation before model gains
  order: 5
---

The step most often skipped in a world-model project is evaluation: everyone iterates on the model, nobody defines "better".

## The order cannot be reversed

Build evaluation first, then optimize. Without a shared definition, iterations turn into arguments — your metric is up, mine is down, and the decision becomes a vote.

## Two things

1. **Internal metrics must reproduce.** Same data, same script, same seed: anyone gets the same number.
2. **Align with external benchmarks.** Compare against public evaluations such as WorldArena and PhyGround so internal metrics do not become self-referential.

## A rule of thumb

If the gap between two models is within evaluation noise, do not claim an improvement. Make the measurement sharp enough first.

## Conclusion

Evaluation is not the cleanup after model work; it is the precondition. Write down how you measure, and optimization gets a direction.
