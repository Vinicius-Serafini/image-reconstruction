# Micro Task 12: Minimalist UI Overhaul

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Redesign the application interface to be minimalist, using a white-based color palette with `blue-500` as the primary accent, soft shadows, and a two-panel responsive layout.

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
1.  **Aesthetic Shift**:
    *   Change the background from dark (`bg-gray-900`) to a very light gray or white (`bg-gray-50` or `bg-white`).
    *   Use `blue-500` for primary actions (buttons, sliders, toggles).
    *   Apply `shadow-soft` or `shadow-md` with low opacity for cards and panels.
2.  **Two-Panel Layout**:
    *   **Panel 1 (Source View)**: Implement a toggle/tab system to switch between:
        *   Original Image
        *   Black and White (Quantized)
        *   Edges (Sobel)
    *   **Panel 2 (Result View)**: Live Canvas showing the generation progress.
3.  **Responsive Design**:
    *   Ensure the sidebar can be toggled or becomes a top-bar/bottom-sheet on mobile.
    *   The two panels should stack vertically on small screens and be side-by-side on larger screens.
4.  **Clean Controls**:
    *   Refactor the sidebar to look clean and professional with consistent spacing and typography.

## Acceptance Criteria
- UI is light-themed and minimalist.
- Layout consists of exactly two main image panels on desktop.
- Panel 1 successfully toggles between all three source states.
- Interface is fully functional and aesthetic on mobile devices.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - `App.vue`: Changed root background to `bg-slate-50` (light theme).
  - `ControlSlider.vue`: Rethemed to white/blue-500 with `bg-blue-50` value badge and `accent-blue-500` range track.
  - `AppSidebar.vue`: Full overhaul — white background, blue-500 primary button, grouped controls into labeled sections with card-style `bg-slate-50 shadow-sm` containers, and mobile collapsible drawer via `isMobileOpen` `ref`.
  - `AppStage.vue`: Reduced to 2 panels (`md:grid-cols-2`). Panel 1 features a segmented tab toggle (Original / B&W / Edges). Panel 2 shows the live generated canvas. Both panels use `bg-white rounded-2xl shadow-md` styling.
