# Micro Task 17: Painterly Texture & Opacity Layering

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Move the engine from "graphical fields of color" to an organic, "charcoal/painterly" style by implementing semi-transparent layering, color jitter, and scumbled stroke offsets.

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
The reference image shows visible charcoal texture, layered values (wet-on-wet look), and imperfect paint mixing. Currently, our strokes are 100% solid and machine-perfectly colored.

## Requirements

1. **Opacity / Flow Control**:
   - Add `brushOpacity` (e.g. 0.8) to the global `config` and a "Flow" slider in the sidebar.
   - Update `drawBrushStroke` to use `ctx.globalAlpha`.

2. **Value Jitter (Organic Tone)**:
   - Introduce a +/- 5% randomized offset to each stroke's `targetShade`.
   - This prevents colors from looking "flat" and simulates paint mixing.

3. **Multi-Stroke Scumbling (Texture Build-up)**:
   - For Phase 1 & 2 (Blocking), draw **two overlapping strokes** in a single call with a tiny random positional offset (0-2px).
   - This creates a "bristly" or "grainy" build-up that looks like physical charcoal rather than vector shapes.

4. **Phase 3 Detail refinement**:
   - For Detail strokes, randomize the opacity even further (e.g. 0.4 to 1.0) to create "soft" and "hard" highlights like the nose and eye in the reference.

## Acceptance Criteria
- Shapes no longer look like solid blocks but show layering and "brush grain."
- Colors have subtle, organic value variations within the same shape.
- The Overall image has the "Chiaroscuro" weight (deep blacks, building-up mid-tones) seen in the reference.
