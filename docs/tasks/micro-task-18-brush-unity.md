# Micro Task 18: Brush Unity & Organic Detail

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Maintain a consistent "painterly" texture throughout the entire generation by removing the high-fidelity detail brush (Brush 2) and using only the organic painterly brush (Brush 1) even for final accents.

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
The previous detail brush (Brush 2) was too "clean" for the charcoal/painterly style requested. By removing it and using only a smaller version of the main organic brush, we achieve a more cohesive artistic finish.

## Requirements

1. **Brush Consolidation (useGeneticEngine.js)**:
   - Identify the `activeBrush` assignments in `loopChunk`.
   - Update Phase 3 (92%+) to use **`activeBrush = cachedBrush1`** instead of `cachedBrush2`.
   - Adjust Phase 3 `phaseScale` to **`2.0`** (instead of 1.5) to keep it "small" but still showing the charcoal grain.

2. **Clean up Reference**:
   - Remove the `import brush2Src` and the `cachedBrush2` logic to keep memory usage minimal.

3. **Phase thresholds**:
   - Maintain the academic style (0-80-92-95%).

## Acceptance Criteria
- All phases of the painting use the same "organic/charcoal" brush texture.
- The 95% final image looks like a "finished painting" with fine contours but still shows the "painterly grain."
- No more "clinical/digital" thin needle strokes in the final phase.
