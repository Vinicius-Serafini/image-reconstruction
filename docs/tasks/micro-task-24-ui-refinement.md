# Micro Task 24: UI Refinement & Interactive Empty State

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Refine the mobile interface hierarchy by ensuring the configuration drawer is the top-most layer and implement an interactive empty-state click-to-upload workflow for better "onboarding."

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
Users expect the "Settings Drawer" to be the highest layer on mobile. Additionally, inviting users to upload by clicking the main canvas area is an intuitive, standard pattern for painting/editing apps.

## Requirements

1. **Z-Index Correction (AppSidebar.vue)**:
   - On mobile (`lg:hidden`), the `aside` should be `z-60`.
   - The backdrop should be `z-50` (covering everything except the settings).

2. **Clickable Placeholder (AppStage.vue)**:
   - Wrap the "Upload an image to begin" container in a `label`.
   - Add a hidden `<input type="file" accept="image/*">`.
   - Import `normalizeImage` from `../utils/imageNormalization.js`.
   - Implement `handleFileUpload` to process and emit `@update:config`.

3. **Event Propagations (App.vue)**:
   - Add `@update:config="Object.assign(config, $event)"` to `AppStage`.

## Acceptance Criteria
- Mobile drawer appears above the "Start Generation" floating button.
- Clicking the screen center when empty triggers the native file picker.
- Successfull upload from either the sidebar or the center canvas updates the app consistently.
