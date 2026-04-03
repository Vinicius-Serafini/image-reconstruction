# Micro Task 16: Phase-Specific Brush Roles & Edge Enforcement

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refactor the relationship between phases and brush variance to achieve a "Classical Academic" look: solid uniform backgrounds/shapes first, then sharp fine-edge finishing.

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
The user wants Big/Medium brushes to strictly "block in" uniform shapes (no jitter) and Small/Detail brushes to "enforce" the edges (sharp precision). Currently, variance logic is magnitude-dependent but doesn't fully distinguish between phases.

## Requirements

1. **Phase Logic Update (useGeneticEngine.js)**:
   - Identify the current phase (1, 2, or 3) and pass it to `drawBrushStroke`.
   - Update thresholds to give Phase 1 (Big) and Phase 2 (Medium) more space (e.g. 0-80% for Phase 1, 80-92% for Phase 2).

2. **Adaptive Variance by Phase (brushRenderer.js)**:
   - **Phase 1 & 2 (Uniform Fill Mode)**: 
     - Disable `sizeMutationChance` entirely.
     - All strokes are strictly uniform in size and color.
     - Brushes are slightly wider than standard to ensure 100% canvas coverage.
   - **Phase 3 (Edge Enforcement Mode)**:
     - Enable `sizeMutationChance` and `brushSizeVar` to refine edges.
     - Use a "Needle Brush" geometry (thinner/longer brushes) to enforce straight/curved lines.
     - Only allow Phase 3 strokes to land where `magnitudeMap > 0.05`.

3. **Angle Map Enforcement**:
   - Ensure Phase 3 brushes strictly follow the `angleMap` with 0% random mutation to "enforce" the contour flow.

## Acceptance Criteria
- Phase 1 & 2 look like a high-end "flat" vector illustration (solid uniform colors).
- Phase 3 adds the detailed, sharp edges that make it look like a "finished painting."
- The canvas has 100% coverage with zero gaps.
