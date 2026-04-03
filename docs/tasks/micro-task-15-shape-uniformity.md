# Micro Task 15: Segmented Shape Uniformity & Edge Variance

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refine the brush renderer to achieve a clean, graphical look: the interiors of shapes must be uniform in color and size, while variance (texture/jitter) is strictly localized to the edges.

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
The user wants a "cleaner" look where broad shapes look like solid fields of color, and the "painting" texture is reserved for refining the edges. Currently, size variance is applied globally.

## Requirements

1. **Adaptive Variance Engine**:
   - Update `drawBrushStroke` in `brushRenderer.js` to accept `magnitudeMap`.
   - **Local Magnitude Sampling**: 
     - Sample the gradient magnitude at the stroke's target pixel.
     - `magnitude < 0.1` -> **Interior Mode**.
     - `magnitude >= 0.1` -> **Edge Mode**.

2. **Interior Mode Logic**:
   - Force `brushWidth` and `brushHeight` to be the baseline phase size (15x, 5x, or 1x) with **zero mutation**.
   - Ensure the color is the exact `targetShade`.
   - Disable any random angle jitter.

3. **Edge Mode Logic**:
   - Apply full `config.sizeMutationChance` and `config.brushSizeVar` logic.
   - Maintain the Sobel angle alignment for crisp contours.

4. **Engine Pass-Through**:
   - Ensure `useGeneticEngine.js` correctly provides the `magnitudeMap` to every `drawBrushStroke` call.

## Acceptance Criteria
- Flat areas (like backgrounds or large shapes) look perfectly smooth and uniform.
- "Painterly" variance and texture are visibly concentrated around the borders of shapes.
- The Overall image looks more like a high-end "vector" or "posterized" painting.
