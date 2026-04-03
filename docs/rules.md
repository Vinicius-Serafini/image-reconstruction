# Project Rules and Guidelines

## Project Constraints
- **Pure Client-Side**: This web application runs entirely on the client side without any backend server. All image processing, file buffering, and execution logic must be done on the browser.
- **Image Formats**: Input images are forced to JPEG formats internally. Alpha channels are stripped to maintain a standardized flat base before processing.

## Tech Stack & Libraries Used
- **Framework**: Vue 3 (Latest)
- **Tooling**: Vite
- **Styling Framework**: Tailwind CSS (Latest)
- **Core Engine**: HTML5 `<canvas>` API natively (no external canvas manipulation libraries like FabricJS or p5.js unless explicitly approved later).

## Vue Style Guides
- **Composition API**: Use Vue 3's Composition API strictly via `<script setup>`. Do not use Options API.
- **Reactivity**: Prefer `ref` over `reactive` for primitives, and group closely related state into `reactive` objects if suitable. Watchers should be utilized cautiously avoiding circular bindings.
- **Component Design**: Keep components small and specialized.
- **No Direct DOM access outside Vue**: Use Template Refs (`ref="canvasEl"`) instead of `document.getElementById` when communicating with `<canvas>`.
- **Async Processing**: Do not block the main thread. Process images via chunked `requestAnimationFrame` yielding chunks. Web Workers are highly encouraged for heavy computation.

## Architecture and Paths
The project uses standard Vite aliasing. Use `@/` which targets the `src/` directory.

- `src/components/`: Stores all `.vue` UI elements. Examples includes buttons, sliders, the file uploader form, and layout wrappers.
- `src/composables/`: Stores reusable Vue composition functions. Examples includes `useGeneticLoop.js`, `useImageProcessing.js`.
- `src/utils/`: Standard JavaScript helper files. Functions like math operations, pixel brightness conversions, arrays, or Sobel operators.
- `src/assets/`: Static media, icons.
- `src/style.css`: The global stylesheet powered by TailwindCSS. All styling shouldn't deviate from utility classes. If complex CSS is absolutely needed, register them using `@apply` in the Tailwinds layers inside this style file.
