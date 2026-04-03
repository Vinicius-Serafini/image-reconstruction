# Micro Task 23: Mobile Configuration Drawer

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Fix the mobile configuration UI by implementing a standard, slide-over drawer with a dimmed backdrop for better accessibility and focus on small screens.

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
The previous implementation toggled the sidebar as a block element, which is not ideal for mobile. A slide-over drawer (drawer) is standard for configuration panels on small viewports.

## Requirements

1. **Slide-over Styling (AppSidebar.vue)**:
   - On mobile (`lg:hidden`), the `aside` should be `fixed inset-y-0 left-0`.
   - Add transition classes for sliding effect (`-translate-x-full` vs `translate-x-0`).
   - Use `z-index: 40` to ensure it overlays the main content.

2. **Dimmed Backdrop**:
   - Add a `bg-slate-900/60` fixed overlay behind the sidebar when it's open.
   - Attach a click handler to the backdrop to close the menu.

3. **Responsive Hierarchy**:
   - Maintain the standard `flex` layout for desktop (`lg:w-[300px]`).
   - Ensure the mobile footer button (`z-50`) stays above the sidebar if needed, or level with it.

## Acceptance Criteria
- Clicking the mobile menu button slides the settings in from the left.
- Clicking the dark background overlay closes the settings.
- Desktop behavior remains unchanged (solid side panel).
