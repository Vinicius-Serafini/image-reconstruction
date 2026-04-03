# Micro Task 28: Academic Mastery Logic

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Evolve the painting engine into a high-end "Academic Mastery" mode, mimicking the classical blocking-to-refinement workflow seen in the provided reference image.

> **Base Task**: This task must follow the execution steps and structure defined in [base-micro-task.md](../base-micro-task.md).

## Agent Execution Steps
1) Read all references.
2) Plan and analyze the optimal strategy.
3) Create a list of steps of execution.
4) Create test cases.
5) Follow the list of execution.
6) Mark as done all the executed activities.
8) Document all changes made.

## Background
The user wants to achieve a more "painterly" and "expressive" look, starting with large, broad shapes and refining them into beautiful highlights and contours.

## Requirements

1. **Form-Following Geometry (brushRenderer.js)**:
   - Use `magnitudeMap` to dynamically adjust the brush's aspect ratio.
   - Areas of strong contrast (edges) should have **longer, thinner strokes** (lengthFactor up to 2.5x).
   - Flat/Blurry areas should use **rounder, soft-edged strokes**.

2. **Refined Phasing (useGeneticEngine.js)**:
   - Adjust thresholds to:
     - **Phase 1 (Bulk)**: 70% (Was 80%).
     - **Phase 2 (Structure)**: 88% (Was 92%).
     - **Phase 3 (Precision)**: 95%.
   - This ensures more time for "Structural Layering" with medium brushes.

3. **Glazy Flow Jitter**:
   - Add a random +/- 20% multiplier to `brushFlow` for each stroke in `brushRenderer.js`.

## Acceptance Criteria
- Phase 1 creates a "sketchier", more textured base than before.
- Strokes in Phase 3 naturally follow the curves of the subject (e.g., following the jawline or hair locks).
- The transition from bulk shapes to fine details feels smoother and more "hand-painted."
