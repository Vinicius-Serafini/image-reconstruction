# Micro Task 3: Image Upload & Normalization

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Handle the user's uploaded image, draw it securely onto a canvas, and constrain it to JPEG format with no alpha channel.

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
1. **File Reader & Validation:** Hook up the file input UI file. When an image is loaded, read it via `FileReader` or `URL.createObjectURL()`.
2. **Draw to Canvas:** Once the image object loads, paint it onto an off-screen `<canvas>` at its native resolution (or scaled down if it exceeds an arbitrary max dimension for performance tracking, like 800px on the longest side).
3. **Format Normalization:** Use `canvas.toDataURL('image/jpeg', 1.0)` or `canvas.toBlob(...)` to forcefully export the loaded image to a JPEG. Because JPEGs don't support transparency, any transparent (alpha channel) areas will naturally flatten to black or white (ensure a white background fill before drawing the image).
4. **State Management:** Keep a reference to this normalized Original JPEG image in the application state and display it in the appropriate area in the UI.

## Acceptance Criteria
- User can select an image, including PNG images with transparency.
- The UI displays the normalized JPEG image.
- Transparent regions in PNGs must visually turn into solid colors (e.g., white) confirming alpha channel removal.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Created `src/utils/imageNormalization.js` which houses native HTML `<canvas>` logic to load a `File`, draw it on a scaled bound of `800px`, strip alpha using `#FFFFFF` fills, and output `'image/jpeg'` Base64.
  - Initialized `originalImage: null` inside the master Reactive `config` found in `App.vue`.
  - Added native `@change="handleFileUpload"` event listener in `AppSidebar.vue` input to execute the normalization utility and emit the result.
  - Linked the `config` payload down to `AppStage.vue` and rendered an `<img>` node mapped to `config.originalImage` conditionally against the "Waiting for upload..." placeholder text.
