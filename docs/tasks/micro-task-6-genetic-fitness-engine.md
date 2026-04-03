# Micro Task 6: Genetic Fitness Engine 

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Set up the core difference comparison logic between the target B&W image and the currently progressing canvas representation.

> **Base Task**: This task must follow the execution steps and structure defined in [base-micro-task.md](../base-micro-task.md).

## Agent Execution Steps
When executing this micro-task, the agent must strictly follow these steps:
1) Read all references contained in the micro-task.
2) Plan and analyze the optimal strategy.
3) Create a list of steps of execution.
4) Create test cases.
5) Follow the list of execution.
6) Mark as done all the executed activities.
7) Run the test cases.
8) document the changes made in the micro-task executed, all changes should be trackable.

## Requirements
1. **Target Image Cache:** Retrieve and store the final `Uint8ClampedArray` data of the Quantized B&W image (from Task 4). This acts as the Target phenotype.
2. **Fitness Evaluator Function:** Create a function that determines "closeness" of two image states. The most common is Mean Squared Error (MSE) or Sum of Absolute Differences (SAD).
   - Write an optimized loop evaluating absolute pixel variance: `diff += Math.abs(current.r - target.r)`. 
   - Note: Because processing millions of pixels iteratively within the main thread stops UI, make sure to consider performance (this is the single heaviest operation in the app).
3. **Score Mapping:** Convert the raw difference sum into a sensible "Proximity Percentage" where `100%` means perfectly identical (diff=0), and lower numbers indicate further discrepancy from the target.

## Acceptance Criteria
- Given two blank canvas buffers, the proximity rate is evaluated correctly.
- A highly optimized routine minimizes overhead for subsequent fast comparisons.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Built `src/utils/geneticFitness.js` to handle `calculateFitness(currentData, targetData)` isolating evaluating metrics deeply away from UI controllers.
  - Implemented the $75\%$ Mathematical Overlap truncation algorithm jumping via `i += 4` extracting exclusively the single Red Channel pointer for calculating robust `Sum of Absolute Differences (SAD)`.
  - Scaled raw deviation outputs down to a deterministic capped percentage `$100 * (1 - (diff / maxDiff))$` strictly ensuring accuracy bounds.
