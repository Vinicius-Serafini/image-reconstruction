# Micro Task 31: Edge-Guided Flow & Engine Consolidation

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Implement "Edge-Guided Flow" so brushstrokes follow the direction of the nearest significant edge, and restore the Two-Phase Bold Engine configuration.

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
The user previously requested that strokes "follow the direction of the nearest edge". In the current engine, strokes in flat areas can have noisy or zero angles. This new logic will search a local radius for the strongest gradient to "guide" the stroke direction, creating a more professional, form-conscious anatomical look.

## Requirements

1. **Edge-Guided Direction (brushRenderer.js)**:
   - Add a `getGuidedAngle` helper to search an 8-pixel radius for the maximum gradient magnitude.
   - If the local pixel's magnitude is low (< 30), use the direction of the found neighbor.
   - This ensures strokes in center-faces follow the jawline/silhouette.

2. **Restore Two-Phase Bold Engine (useGeneticEngine.js)**:
   - Re-implement 2-phase (Scales 20 / 8).
   - Re-implement 0-75-95 thresholds.

3. **Restore Academic Flourishes (brushRenderer.js)**:
   - Re-implement **Dynamic Elongation** (length factor based on contrast).
   - Re-implement **Flow Jitter** (+/- 20% glazy variance).

## Acceptance Criteria
- Brushstrokes in flat mid-tones (like cheeks or background) align themselves with the nearest subject edge.
- Engine only displays "Phase 1 / 2" and "Phase 2 / 2".
- Phase 1 uses massive Scale 20 strokes for blocking.
- The 95% result looks purely painterly.
