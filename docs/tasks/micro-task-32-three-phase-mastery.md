# Micro Task 32: 3-Phase Mastery Engine

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Restore the three-phase "Academic Study" workflow (Bulk, Structural, and Accents) to allow for fine refinement of delicate features.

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
The user previously requested to skip Phase 3, but now wants to restore it. This task involves re-integrating the small detail brush (Scale 1.2) into the final stage of the painting while ensuring it benefits from the latest Edge-Guided Flow logic.

## Requirements

1. **Restore 3-Phase Progression (useGeneticEngine.js)**:
   - Update `loopChunk` to reflect three phases:
     - **Phase 1 (Bulk Underpainting)**: 0% -> **70%** (Scale 20).
     - **Phase 2 (Structural Mastery)**: 70% -> **92%** (Scale 8).
     - **Phase 3 (Precision Accents)**: 92% -> **95%** (Scale 1.2).
   - Update UI labels to display "Phase 1 / 3", "Phase 2 / 3", and "Phase 3 / 3".

2. **Restore Accent Specialization (brushRenderer.js)**:
   - Re-implement variable transparency for Phase 3 strokes to allow for delicate, high-fidelity highlights.
   - Maintain the **Edge-Guided Flow** (nearest silhouette following) for even the smallest strokes.

## Acceptance Criteria
- UI displays the 3-phase progression clearly.
- Painting resolves into high detail (eyes, lips, sharp edges) using the small Scale 1.2 brush at the end.
- All strokes, regardless of phase, follow the anatomically correct flow guided by edges.
