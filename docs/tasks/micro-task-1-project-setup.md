# Micro Task 1: Project Setup

> **Reference**: Ensure you follow the guidelines and constraints specified in [rules.md](../rules.md).

**Objective**: Initialize the Vue 3 project with Vite and TailwindCSS for a purely client-side web application.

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
1. **Scaffold Project:** Use Vite to create a Vue 3 project in the root directory (`npx create-vite@latest . --template vue`).
2. **Tailwind CSS:** Install Tailwind CSS with PostCSS and Autoprefixer. Follow the Vite + Tailwind integration guide. Configure Tailwind to purge unused styles in the production build. Ensure the latest version of Tailwind is used.
3. **Architecture:** Clean up the default Vite/Vue boilerplate (clear `App.vue`, remove `HelloWorld.vue`). 
4. **Folder Structure:** Create the following directory structure:
   - `src/components/`: For UI elements.
   - `src/composables/`: For separating logic (like the genetic algorithm state or canvas manipulators).
   - `src/utils/`: For helper functions (image processors, calculations).
5. **Base Styling:** Set a dark mode or sleek, dynamic background in `src/style.css` (or `index.css`) to align with a premium aesthetic design pattern.

## Acceptance Criteria
- Running `npm run dev` starts the application without errors.
- A dummy div with a utility class like `bg-blue-500` demonstrates that Tailwind is properly configured.
- The folder structure is clean and ready for development.

## Execution Log
- **Status:** Completed
- **Changes Tracked:**
  - Manually scaffolded Vite + Vue + Tailwind setup (created `package.json`, `index.html`, `vite.config.js`, `postcss.config.js`, `tailwind.config.js`, `src/App.vue`, `src/main.js`, `src/style.css`).
  - Created `docs/rules.md` documenting architecture and paths.
  - Created `docs/base-micro-task.md` storing agent execution boilerplate.
  - Attached Boilerplate pointers to all `micro-task` files.
