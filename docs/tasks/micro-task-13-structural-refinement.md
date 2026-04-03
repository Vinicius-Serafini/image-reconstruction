# Micro Task 13: Structural Refinement (Phase II)

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Improved generative process focusing on Macro-to-Micro progression, sleek uniform contours, and 100% canvas coverage (no gaps).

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
The user wants to move beyond the simple iterative loop of Task 12 by adding structural awareness and filling the gaps left in flat areas.

## Requirements

1. **Mean-Gray Initial Fill**:
   - In `extractTargetData`, calculate the average grayscale value of the target image.
   - Set the initial `bestCtx.fillStyle` to this mean color instead of pure white.

2. **Angle Map Smoothing**:
   - In `edgeDetection.js`, implement a local smoothing pass on the `angleMap`.
   - This ensures strokes follow "straight or curved" lines smoothly rather than jittering based on noise.

3. **Blended Sampling Strategy**:
   - Update `loopChunk` to use a mixed sampling strategy:
     `Math.random() < uniformWeight ? sampleUniform() : samplePosition(config.magnitudeMap)`
   - Phase 1 (0-50%): `uniformWeight = 1.0` (Broad canvas fill)
   - Phase 2 (50-80%): `uniformWeight = 0.4` (Focused edges + shape fill)
   - Phase 3 (80-100%): `uniformWeight = 0.1` (Detail refinement + gap fill)

4. **Brush Logic Refresh**:
   - Phase 1: Use large brushes (8x-15x) for backgrounds.
   - Phase 3: Exclusively use brush 2 (finest) for edges.

## Acceptance Criteria
- No empty canvas gaps remain in late-phase paintings.
- Contours look "sleeker" and more uniform (straight/curved alignment).
- Macro-to-micro progression feels natural and fills the canvas.
