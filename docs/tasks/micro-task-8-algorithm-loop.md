# Micro Task 8: Algorithm Loop & Integration

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Tie all components together into the execution loop that creates the final image until the targeted proximity percentage is achieved.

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
1. **State Bootstrapping:** When the "Start Engine" button is clicked:
   - Capture latest UI variables.
   - Prep the "Testing" canvas and "Best" canvas (as copies of white backgrounds).
   - Evaluate initial Proximity Rate against the target image.
2. **The Run Loop:** Create a non-blocking looping system (via `requestAnimationFrame` yielding chunks, or a Web Worker to avoid freezing the browser tabs).
   - **Step A:** Copy "Best" state to "Testing" state.
   - **Step B:** Pick *N* random spatial coordinates and draw brush strokes via *Task 7 renderer* onto the "Testing" canvas.
   - **Step C:** Feed "Testing" canvas to the *Task 6 fitness evaluator*.
   - **Step D:** Compare: If `Testing Fitness > Best Fitness`, accept the stroke, copy "Testing" to "Best". Update the current "Proximity %" value. Wait for the DOM display to patch. Else, reject the changes by keeping the previous "Best".
3. **Termination:** Interrupt the loop when the target proximity rate configuration is matched (e.g. when `>= 70%`) or when the user intervenes with the Stop/Pause button. 
4. **UI Stream:** The User should witness the image forming brushstroke-by-brushstroke organically without experiencing full UI locking.

## Acceptance Criteria
- Application is able to reach the 70% proximity threshold.
- The UI controls (Sliders) dictate the generated output rules (adjusting sizing randomness).
- Generating the canvas is visually visible as progress ticks on the live interface.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Designed `src/composables/useGeneticEngine.js`, abstracting the recursive core outside of Vue Lifecycle to safely utilize explicit HTML5 constraints.
  - Implemented the algorithm leveraging `requestAnimationFrame()` firing rapid batches (10 executions per frame) without destroying the DOM event loop!
  - `start`/`pause` interactions structurally mapped through `AppSidebar.vue` cleanly altering bounded states visually.
  - Final generation payload outputs natively back into `AppStage.vue`, updating the Progress Proximity Bar live organically!
