# Micro Task 14: Classical Academic Style Phasing

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refactor the genetic phase thresholds to match the "Classical Academic" workflow (Underpainting -> Blocking In -> Layering -> Accents/Details).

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
Classical painting follows a very specific progression: big shapes establish light and shadow (80% of the visual weight) before any fine detail is applied. The current engine transitions to small brushes too early (at 50%).

## Requirements

1. **Academic Threshold Re-balancing**:
   - Update `loopChunk` in `useGeneticEngine.js`:
     - **Phase 1 (Big Shapes)**: Stays active from `0` to **`80%`** proximity. (Scale 15x, Uniform 1.0)
     - **Phase 2 (Structural Shapes)**: Stays active from `80%` to **`90%`** proximity. (Scale 5x, Uniform 0.4)
     - **Phase 3 (Atomic Accents)**: Stays active from `90%` to **`95%+`** proximity. (Scale 1.5x, Uniform 0.1)

2. **Phase Text Alignment**:
   - Update `currentPhaseText` to reflect academic terminology: 
     - "Phase 1: Academic Underpainting"
     - "Phase 2: Structural Layering"
     - "Phase 3: High Fidelity Accents"

3. **Performance Tune**:
   - Increase `BATCH_SIZE` to **`20`** to handle the long Phase 1 period efficiently.

## Acceptance Criteria
- Engine stays in Phase 1 (Big Brushes) until the image is 80% similar to the target.
- The 80% image looks like a "complete but soft" painting.
- Phase 3 only starts at 90%, preserving the "broad stroke" look of academic art in most areas.
