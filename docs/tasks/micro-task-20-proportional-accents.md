# Micro Task 20: Proportional Detail Accents

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refine the final detailing phase (Phase 3) by removing the "needle" distortion and ensuring strokes are smaller, shorter, and maintain the original brush's proportions.

> **Base Task**: This task must follow the execution steps and structure defined in [base-micro-task.md](../base-micro-task.md).

## Agent Execution Steps
1) Read all references.
2) Plan and analyze the optimal strategy.
3) Create a list of steps of execution.
4) Create test cases.
5) Follow the list of execution.
6) Mark as done all the executed activities.
7) Document all changes made.

## Background
Previously, the engine distorted detail strokes to be 50% thinner and 150% longer (needle mode). Per user feedback, these should be shorter and keep their original aspect ratio.

## Requirements

1. **Remove Needle Distortion (brushRenderer.js)**:
   - Identify the Phase 3 block in `drawBrushStroke`.
   - Remove the `brushWidth *= 0.5` and `brushHeight *= 1.5` logic.

2. **Scale Reduction (useGeneticEngine.js)**:
   - Update the `phaseScale` for Phase 3 from `2.0` to **`1.2`**.
   - This makes the strokes "shorter" and "less wide" compared to the layering phase (5.0 scale), while keeping the original 1:3 ratio.

## Acceptance Criteria
- All phases maintain the same organic brush shape.
- Phase 3 strokes are tiny and delicate, perfect for contours.
- No more "stretched" or "squeezed" strokes at the end.
