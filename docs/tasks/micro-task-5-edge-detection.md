# Micro Task 5: Edge Detection (Sobel Filter)

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Compute the edge magnitudes and directional angles of the quantized grayscale image. This edge direction map will be used to guide the rotation of brush strokes.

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
1. **Sobel Convolution Function:** Write a utility that takes the `ImageData` from the Grayscale output and applies a discrete differentiation operator (Sobel Matrix).
   - `Gx`: `[-1, 0, 1, -2, 0, 2, -1, 0, 1]`
   - `Gy`: `[-1, -2, -1, 0, 0, 0, 1, 2, 1]`
2. **Compute Magnitude and Direction:**
   - Iterate exactly over the pixels. For each pixel calculate $G_x$ and $G_y$.
   - The edge magnitude is $\sqrt{G_x^2 + G_y^2}$. Note this mostly to visually track edge bounds.
   - The edge angle is $\arctan{2(G_y, G_x)}$. Convert it to degrees (between -180 and 180 degrees) or radians.
3. **Store Angle Map:** Instead of pushing these back strictly as `ImageData`, maintain an internal 2D array or flat `Float32Array` containing the computed angles for each corresponding `(x, y)` coordinate.
4. **Display Edges:** For UI feedback, generate a displayable canvas representation of the edge map (e.g. tracing magnitude values as brightness).

## Acceptance Criteria
- A visible edge-detected image is generated alongside the Grayscale display.
- An accurate representation of pixel angles is securely cached in memory and can answer the query: "What is the edge angle for coordinate x,y?"

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Designed `src/utils/edgeDetection.js` mapping the mathematical Sobel Operators `Gx` and `Gy` in a localized 3x3 convolution loop. It resolves the visual magnitude image alongside a raw `Float32Array` containing absolute boundary angles!
  - Threaded `edgeImage` and `angleMap` states deeply into `src/App.vue`. Added a Vue `watch` listener monitoring `quantizedImage` to instantly filter boundaries seamlessly off the UI main thread.
  - Implemented an elegant Toggle mechanism inside the Panel 2 header of `src/components/AppStage.vue`. Using a lightweight `ref()`, it permits smooth switching between the previous B&W Quantized layout and the brand-new structural edge glowing map!
