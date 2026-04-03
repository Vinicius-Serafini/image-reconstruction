# Micro Task 4: Grayscale and Quantization

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Convert the normalized image into a posterized black-and-white image grouped by a limited number of shades of gray (quantization).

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
1. **Pixel Array Access:** Load the normalized image onto an internal hidden canvas to access `ctx.getImageData(...)`.
2. **Luminosity to Grayscale:** Iterate over the `Uint8ClampedArray` (pixels array `R,G,B,A`) and calculate the luminance for each pixel. Use a formula like `0.299 * R + 0.587 * G + 0.114 * B`.
3. **Quantization Logic (Shades of Gray):** Based on the UI setting "Shades of Gray" (N, between 1 and 10), assign the grayscale luminance to the closest bucket. For example, if N=5, valid shades are 0, 64, 128, 192, 255.
   - Divide the 0-255 range into N buckets.
   - For a given luminance, snap it to the center value of the bucket it falls into.
4. **Render Result:** Apply the quantized luminosity back to the `R`, `G`, and `B` channels and place the `ImageData` onto a target canvas.
5. **Reactivity:** This process should trigger/recalculate whenever a new image is loaded or the "Shades of Gray" UI slider is moved.

## Acceptance Criteria
- Uploaded image successfully transforms into strict grayscale.
- Changing the "Shades of Gray" slider visually changes the degree of "posterization" for the black and white image.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Created `src/utils/imageQuantization.js` extracting the performance-heavy pixel manipulation loop algorithm using the formula `0.299 * R + 0.587 * G + 0.114 * B`. It bins pixel luminance natively between 1 and 10 dynamic buckets.
  - Linked `config.quantizedImage: null` into the reactive state pattern located in `src/App.vue`.
  - Added native `watch([() => config.originalImage, () => config.shadesOfGray])` allowing dynamic recalculations triggered specifically by payload upload or UI slider interactions!
  - Exposed `<img v-if="config?.quantizedImage" :src="config.quantizedImage" />` rendering specifically inside Panel 2 layout of `src/components/AppStage.vue`.
