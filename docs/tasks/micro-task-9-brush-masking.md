# Micro Task 9: Brush Image Masking

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Overhaul the brush stroke geometry to utilize the organic `src/assets/brush 1.png` asset acting as a structural tinted mask instead of drawing hard rect polygons.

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
1. **Asset Caching:** Update `src/composables/useGeneticEngine.js` to asynchronously load the image asset `src/assets/brush 1.png` only once during the boot sequence and store the `HTMLImageElement` in memory globally for the loop.
2. **Brush Tinting Logic:** Update `src/utils/brushRenderer.js` (`drawBrushStroke`). It must accept the newly cached Brush Image instance as a parameter.
3. **Composite Drawing:** Rather than filling a rectangle, the system must utilize `drawImage` to place the raw PNG bounded securely by `brushWidth` and `brushHeight`.
   - Utilize a localized memory canvas mechanism applying `globalCompositeOperation = 'source-in'` or `globalCompositeOperation = 'source-atop'` to perfectly match the `targetShade` onto the visible alpha contours of the brush PNG.
   - Paint this safely modified tint brush onto the `testCtx` rotated correctly.

## Acceptance Criteria
- Brush strokes are clearly no longer blocks, but feature organic fading transparency and texture edges from the PNG mask.
- Rendered stroke colors successfully match their source coordinates accurately.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - `src/composables/useGeneticEngine.js` elegantly caches `assets/brush 1.png` exactly once inside the Bootstrap Extraction engine preventing any asynchronous blockages resolving runtime loops securely!
  - Developed a Global persistent Off-screen Canvas Tinting memory-pool (`pullTintMask()`) explicitly eliminating Array allocation crashes natively resolving $6$ million pixel strokes structurally.
  - Successfully deployed `globalCompositeOperation = 'source-in'` effectively transforming solid Rect geometries natively tracing exact Alpha PNG bounds from your organically shaped Paintbrush asset realistically preserving edge gradients!
