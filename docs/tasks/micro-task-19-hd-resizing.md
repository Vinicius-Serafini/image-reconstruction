# Micro Task 19: HD Image Normalization

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Scale uploaded images to a maximum of HD (1920x1080) proportional size, ensuring higher fidelity while preventing extremely large files from breaking the engine.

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
Currently, the image normalization utility caps images at 800px. For better painterly results, 1080p (HD) resolution provides better detail for the genetic engine to refine.

## Requirements

1. **HD Dimension Update (imageNormalization.js)**:
   - Identify the `maxDimension` default value in `normalizeImage`.
   - Update it from `800` to **`1920`**.
   - Ensure the logic correctly handles both portrait and landscape by scaling the longest edge to 1920.

2. **UI Verification**:
   - Confirm that `AppSidebar.vue` doesn't pass a forced lower limit to the utility.

## Acceptance Criteria
- Uploaded images larger than HD are scaled down to 1920px (width or height) proportionally.
- Uploaded images smaller than HD remain at their original size.
- Aspect ratio is perfectly preserved.
- No alpha channel remains (flattened to white).
