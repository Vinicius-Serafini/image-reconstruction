# Micro Task 7: Brush Stroke Renderer

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Draw the atomic element of the generated image—a square brush stroke (and optionally later a loaded PNG) colored in one of our shades, angled by rules, and constrained by randomness.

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
1. **Context and State Management:** Ensure there is an off-screen `<canvas>` containing the "working model" (initially fully clear or standard background fill).
2. **Stroke Generation Logic**: Given a coordinate `(x, y)`:
   - Identify the primary gray color of the TARGET B&W image at `(x, y)`. The stroke will use this gray color to match the area.
   - Look up the Edge Direction/Angle from the array generated in *Task 5* at coordinate `(x, y)`.
3. **Apply Variance Constraints:** 
   - A base size (e.g., width 10px, height 30px brush setup). Let $\Delta S$ be Brush Size Variance % (UI config). Give it a 5% chance to increase/decrease dimensions randomly inside the span $[-\Delta S, \Delta S]$.
   - Let $\Delta A$ be Brush Angle Variance° (UI config). Give it a 5% chance to randomize direction offset inside the span $[-\Delta A, \Delta A]$ against the base edge direction retrieved.
4. **Drawing Function:** Use Canvas `ctx.save()`, `ctx.translate()`, `ctx.rotate()`, `ctx.fillStyle` and `ctx.fillRect()` to render the rotated shape onto the working model canvas. `ctx.restore()`.

## Acceptance Criteria
- Applying the function manually in console cleanly deposits appropriately sized and angled squares onto the canvas.
- The 5% trigger chance properties logic behave correctly against the established UI limits limit parameters.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Written `src/utils/brushRenderer.js` building the geometric Canvas API logic `drawBrushStroke()`. 
  - It safely identifies its respective bounds utilizing the array structures avoiding runtime bounds `safeIndex` crashes safely spanning the pixel buffer mapping!
  - Developed and mathematically scaled UI bounds evaluating `Math.random() < 0.05` securely assigning Variance Offsets for **Brush Size Variance** ($[-\Delta S, \Delta S]\%$) and **Direction Angle** ($[-\Delta A, \Delta A]^\circ$), translating bounds directly inside trigonometric $Radiometric$ constraints resolving properly drawing rotations natively.
  - Rectangular strokes (default initialized at `4x12`) effectively utilize `ctx.save() / translate() / rotate() / restore()` resolving strokes isolated safely from breaking general Canvas transforms.
