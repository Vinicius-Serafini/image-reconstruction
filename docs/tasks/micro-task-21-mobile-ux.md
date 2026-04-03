# Micro Task 21: Mobile UX & Multi-Generation

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Optimize the painting interface for mobile devices with responsive layouts and enable a streamlined "rerun" workflow for generating multiple artistic interpretations from one source.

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
Users on small screens need accessible controls and images that fit their viewport. Additionally, artistic genetic engines are exploratory; users often want to try again to get a different result without re-uploading.

## Requirements

1. **Mobile Header & Footer (AppSidebar.vue)**:
   - Add a `sticky top-0` bar with Title and Menu toggle.
   - Add a `fixed bottom-0` floating footer containing the "Start/Pause" button only on mobile.
   - Ensure the sidebar panel doesn't overlap the drawer button when open.

2. **Responsive Canvas (AppStage.vue)**:
   - Apply `max-h-[70vh]` or `max-h-[50vh]` constraints to the source image and live canvas.
   - Use `object-contain` to keep them proportional within the screen boundaries.

3. **Multi-Try Logic (useGeneticEngine.js)**:
   - Update `toggleEngine`. If `currentProximity >= config.targetProximity`, reset the `bestCtx` with its initial mean shade.
   - This allows users to simply click "Start" again to begin a brand new evolution (different random seed).

## Acceptance Criteria
- "Start Generation" button is always reachable on mobile via the footer.
- Images never overflow the screen vertically on any device.
- Clicking "Start" after an image is 100% finished starts a fresh interpretation of the same photo.
