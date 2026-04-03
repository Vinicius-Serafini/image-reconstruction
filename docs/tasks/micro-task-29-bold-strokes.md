# Micro Task 29: Bold Stroke Domination

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refine the phasing system to prioritize large and medium strokes for a more "confident" and "painterly" feel, following user feedback to avoid over-detailing too early.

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
The user wants to see more "Big" (Phase 1) and "Medium" (Phase 2) strokes. Currently, the engine transitions to Phase 3 accents at 88%. By extending these phases and increasing their brush scale, the final painting will have a much bolder, less clinical aesthetic.

## Requirements

1. **Extended Phasing (useGeneticEngine.js)**:
   - Update thresholds to:
     - **Phase 1 (Big Bulk)**: 0% -> **75%** (Was 70%). 
     - **Phase 2 (Medium Structure)**: 75% -> **92%** (Was 88%).
     - **Phase 3 (Small Accents)**: 92% -> 95%.

2. **Increased Brush Scale (useGeneticEngine.js)**:
   - Increase the base scale for the earlier phases:
     - **Phase 1**: Set `phaseScale = 20` (Was 15).
     - **Phase 2**: Set `phaseScale = 8` (Was 5).
     - **Phase 3**: Keep `phaseScale = 1.2` (for fine contours).

## Acceptance Criteria
- Phase 1 covers the canvas with fewer, massive "underpainting" strokes.
- Phase 2 (Medium) remains active for almost 1/4 of the total evolution (75% -> 92%).
- The final result is dominated by visible, painterly "structural" strokes rather than tiny details.
