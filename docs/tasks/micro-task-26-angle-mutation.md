# Micro Task 26: Angle Mutation Logic

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Fix the missing rotation variance logic in the brush renderer to allow users to control brush "jitter" and "drift" through the AI configuration.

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
The user noticed that the **Angle Variance** and **Angle Mutation Chance** sliders weren't actually affecting the generated output. The engine was strictly following the Sobel edge map without internal variance.

## Requirements

1. **Implement Rotation Variance (brushRenderer.js)**:
   - Identify the `angleRad` calculation in the `drawBrushStroke` function.
   - Use `Math.random() < ((config.angleMutationChance ?? 5) / 100)` to trigger mutation.
   - If triggered, apply an offset based on `config.brushAngleVar` (maximum variance in degrees).
   - Ensure the result is correctly rotated by `ctx.rotate(angleRad)`.

2. **Maintain Organic Texture**:
   - The variance should feel natural, allowing for "bristly" strokes that mostly follow edges but have artistic drift.

## Acceptance Criteria
- Setting `Angle Mutation Chance` to 100% and `Angle Variance` to 180 results in completely random stroke orientations.
- Low variance settings produce slightly "rougher" and more organic edges compared to the previous robotic alignment.
