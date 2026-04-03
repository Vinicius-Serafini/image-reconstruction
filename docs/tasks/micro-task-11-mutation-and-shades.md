# Micro Task 11: Mutation UI and Spatial Shade Falloff

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Dynamically configure brush variance probabilities natively, and rewrite the native quantization sequence to apply an Exponential Gradient (Gamma) natively compressing shadow arrays and expanding highlights organically!

> **Base Task**: This task must follow the execution steps and structure defined in [base-micro-task.md](../base-micro-task.md).

## Agent Execution Steps
When executing this micro-task, the agent must strictly follow these steps:
1) Read all references contained in the micro-task.
2) Plan and analyze the optimal strategy.
3) Create a list of steps of execution.
4) Create test cases.
5) Follow the list of execution.
6) Mark as done all the executed activities.
7) Run the test cases.
8) document the changes made in the micro-task executed, all changes should be trackable.

## Requirements
1. **Mutation Controllers:** 
   - Define `sizeMutationChance` and `angleMutationChance` organically defaulting to `5` inside `App.vue`.
   - Embed UI sliders matching formatting limits natively into `AppSidebar.vue`.
   - Connect these parameters dynamically evaluating `Math.random() < (config.sizeMutationChance / 100)` logic natively inside `src/utils/brushRenderer.js`.
2. **Logarithmic Shade Separation:**
   - Instead of linearly slicing bucket distances `(max - min) / levels` entirely inside `imageQuantization.js`, inject an Exponential power mapping constraint!
   - Convert spatial indexes natively: `$index / (levels - 1)$`. Raise it natively to `$P=2.0$`. Apply `$255 \times value$` mapping boundaries seamlessly allocating dramatically tighter jumps natively near deep Shadow boundaries securely mapping lighter tones farther apart mimicking organic brush limits perfectly!

## Acceptance Criteria
- Sliding the UI natively forces completely unhinged structural mutations directly on the Canvas without crashing arrays.
- Images generated output notably denser shadow definition natively preserving edge structures organically!

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Added `sizeMutationChance` and `angleMutationChance` to the reactive `config` in `App.vue` (both defaulting to `5`).
  - Added two new `ControlSlider` instances inside `AppSidebar.vue` under "Brush Settings" wired to the new config keys.
  - Replaced hardcoded `0.05` probability gates in `brushRenderer.js` with `(config.sizeMutationChance / 100)` and `(config.angleMutationChance / 100)` respectively.
  - Rewrote `imageQuantization.js` to precompute a `GAMMA=2.0` exponential shade palette, then assign each pixel its nearest palette entry — producing rich shadows and airy highlights.
