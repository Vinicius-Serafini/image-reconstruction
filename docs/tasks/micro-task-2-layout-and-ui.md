# Micro Task 2: Layout and UI Components

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Build the initial user interface using Tailwind CSS focused on high-quality visual aesthetics, responsiveness, and appropriate layouts for the controls and image displays.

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
1. **Premium Design Language:** Apply dark mode defaults with vibrant accent colors. Ensure smooth transitions, hover effects, and a glassmorphism (translucency + blur) feel where appropriate for floating controls. Typography should feel modern (Inter or Roboto).
2. **Main Layout Grid:** Split the screen into two main areas: A control sidebar (or top bar) and a display stage.
3. **Control Panel Components:**
   - **File Input:** A stylized drag-and-drop or button component for uploading a single image.
   - **Range Sliders:** Include sliders with clear labels and current value displays:
     - **Shades of Gray**: Range `[1, 10]`, Step `1`, Default `5`.
     - **Brush Size Variance (%)**: Range `[0, 100]`, Step `1`, Default `15`. (Represents `±15%` max size delta).
     - **Brush Angle Variance (deg)**: Range `[0, 180]`, Step `1`, Default `30`. (Represents `±30deg` max angle delta).
     - **Target Proximity Rate (%)**: Range `[1, 100]`, Step `1`, Default `70`. Target fitness rate before stopping.
   - **Action Buttons**: A "Start/Pause" generation toggle button.
4. **Display Stage Component:** 
   - Side-by-side or tabbed view showing: `Original Image` (Normalized), `Processed Image` (B&W/Edges), and `Resulting Image` (The Live Canvas).

## Acceptance Criteria
- Visually clear and aesthetic controls that update reactive state properties (Vue ref/reactive) when modified.
- Placeholder areas ready to accept `<canvas>` or `<img>` tags for later steps perfectly sized dynamically through CSS.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Added `Inter` font to `index.html` and configured `tailwind.config.js` sans family.
  - Developed decoupled Vue Component `src/components/ControlSlider.vue`.
  - Constructed left sidebar UI logic in `src/components/AppSidebar.vue` linking sliders to external reactive configuration object.
  - Established visual display stage grids and glassmorphism styling in `src/components/AppStage.vue`.
  - Integrated `AppSidebar` and `AppStage` inside `src/App.vue` tied to a global Reactive `config`.
