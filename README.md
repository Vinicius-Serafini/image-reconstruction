# Genetic Painting: Academic Generative Engine

A toy project for a phase-based image reconstruction engine that utilizes genetic algorithms and painterly brush strokes to recreate images with an organic, "academic underpainting" aesthetic.

![til](./readmeassets/Gravação-de-Tela-2026-04-03-182252.gif)

---

## 🎨 Overview

**Genetic Painting** is more than just a filter; it's a structural evolution engine. It reconstructs any target image by iteratively placing brush strokes that are refined through a fitness evaluation process. The engine follows an "Academic Mastery" workflow, prioritizing structural integrity and canvas coverage before diving into fine details.

## ✨ Key Features

- **Progressive Evolution**: A three-phase workflow that mimics classical painting techniques:
  - **Phase 1: Bulk Underpainting**: Rapidly establishes base tones and eliminates canvas gaps.
  - **Phase 2: Structural Mastery**: Follows the natural flow of image contours using advanced edge detection.
  - **Phase 3: Precision Accents**: Sharpens features and adds micro-details for a high-fidelity finish.

- **Academic Structural Flow**: Uses **Sobel Filter** edge detection combined with a **Gradient Smoothing** pass to ensure strokes follow organic, sleeker contours rather than jagged pixel boundaries.

- **Organic Aesthetics**:
  - **Charcoal-like Textures**: Distressed brush textures for a tactile, hand-drawn feel.
  - **Adaptive Brush Variance**: Brush size, angle, and flow mutate based on the local importance and complexity of the image region (Magnitude Mapping).

- **Mobile-Responsive UI**: A sleek, modern dashboard built with **Vue 3** and **Tailwind CSS**, optimized for both desktop and mobile devices.

## 🛠️ Technical Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Processing**:
  - **HTML5 Canvas API**: High-frequency, low-latency drawing operations.
  - **Custom Image Processing**: Sobel Edge Detection, Grayscale Quantization, and Magnitude-weighted Sampling.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- `npm` or `yarn`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Vinicius-Serafini/image-reconstruction.git
   ```

2. **Navigate to the project directory**:
   ```bash
   cd genetic-painting
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

### Development

Run the local development server:
```bash
npm run dev
```

### Production

Build the project for production:
```bash
npm run build
```

### 🌐 Deployment

This project is configured for automated deployment to **GitHub Pages** via GitHub Actions.

- **Automated Workflow**: Every push to the `main` branch triggers the `.github/workflows/deploy.yml` action, which builds the project and deploys it to the `gh-pages` branch.
- **Live Demo**: Once deployed, the project is available at: `https://Vinicius-Serafini.github.io/image-reconstruction/`

> [!TIP]
> Ensure that GitHub Actions has "Read and write permissions" enabled in your repository settings (**Settings > Actions > General > Workflow permissions**).

---

## 🏗️ Project Structure

- `src/composables/useGeneticEngine.js`: The core evolution logic and phase management.
- `src/utils/edgeDetection.js`: Sobel-based gradient and magnitude calculation.
- `src/utils/brushRenderer.js`: Logic for drawing adaptive, textured brush strokes.
- `src/components/`: Modular UI components (`AppSidebar`, `AppStage`).

---

## 🧬 How it Works

The engine operates on a simple but powerful loop:
1. **Sample**: Choose a location on the canvas (biased toward areas with more detail).
2. **Mutate**: Generate a brush stroke with slightly randomized parameters (size, angle, flow).
3. **Trace**: Match the stroke orientation to the image's structural flow.
4. **Evaluate**: Use a **Fitness Function** to see if the new stroke makes the canvas look more like the target image.
5. **Evolve**: If it's an improvement, keep it; otherwise, try again.

---

*Developed for the pursuit of generative artistry and technical precision.*
