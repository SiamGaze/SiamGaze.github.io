---
title: Three layers of sim-to-real gap
description: Physics calibration, mixed data, evaluation consistency — miss one and the data is not trustworthy.
sidebar:
  label: Three layers of sim-to-real gap
  order: 3
---

The gap between simulation and the real robot cannot be blamed on "simulation is inaccurate" as a whole. I split it into three layers.

## 1. Physical realism

No blind domain randomization. Calibrate the key physical quantities first — friction, mass, contact stiffness — and infer parameters from real data. Randomization is the last resort, not the first.

## 2. Data ratio

Mix physics-realistic generated data with real collection, and control the sim/real ratio. The ratio is a hyperparameter; set it with experiments, not intuition.

## 3. Evaluation consistency

Simulation metrics must be validated against real-robot metrics. Data whose consistency check fails does not enter the training set. This is the most important layer and the easiest to skip.

## Conclusion

Miss one layer and the data is not trustworthy. Fix physics first, tune the ratio second, and gate the entrance with consistency.
