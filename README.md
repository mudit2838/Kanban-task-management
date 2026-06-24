# ProDesk Kanban Task Board

## Overview
**ProDesk Kanban** is a highly interactive, accessible, and responsive Kanban Task Board SaaS application built using **React 19**, **Vite**, and **Tailwind CSS**. It is designed to provide project managers, teams, and developers with an efficient, visual, and offline-first task tracking workspace. 

The application leverages `@dnd-kit` for physics-based drag-and-drop workflow adjustments (supporting touch, pointer, and keyboard controls) and preserves board states across browser refreshes via a custom storage hook.

---
## Live Demo

**Live Website:** [https://kanban-task-management-kappa-orcin.vercel.app]

**GitHub Repository:** [https://github.com/mudit2838/kanban-task-management.git]

---
## Features

* **Drag-and-Drop Workflow Layouts**: Smooth column-to-column or intra-column sorting using `@dnd-kit` mechanics, complete with animated `DragOverlay` previews and touch/keyboard accessibility sensors.
* **Offline-First State Persistence with Write Debouncing**: Custom state hooks synchronize active tasks and light/dark theme choices to `window.localStorage`. Writes to storage are debounced by `300ms` to eliminate synchronous thread blocking and layout jank during drag gestures.
* **High-Performance Debounced Search Filter**: A dedicated filter bar searches through all columns instantly. Text input changes are debounced by `150ms` locally before triggering board-wide re-filtering, preserving typing responsiveness. Shortcuts `/` or `Ctrl/Cmd + K` automatically focus the search bar.
* **Component Re-Render Optimization**: Static or non-interactive container elements (such as `DashboardHeader` and `TaskCreationForm`) are wrapped in `React.memo` to prevent redundant re-renders when unrelated parent states change.
* **Dynamic Title Editing**: Double-click or click any task title to edit it inline. Focus and blur event handlers automatically persist edits on `Enter`/blur or cancel changes on `Escape`.
* **Dynamic Priority Badge Rendering**: Cards feature color-coded tags and shadow borders mapped to three levels of priority: High (Red/Rose glow), Medium (Amber glow), and Low (Emerald glow) for immediate visual hierarchy.
* **Task Management Modal**: Collapsible, centered dialog form to register new tasks with instant input validation (prevents empty submissions) and custom styling.
* **Interactive Statistics Tracker**: Header details live status counters (To Do, Active, Completed, Total) and displays a responsive project progress bar detailing completion percentage.
* **Adaptive Dark/Light Theme**: A simple theme switcher triggers class-based CSS dark mode, retaining selections via state persistence.

## Tech Stack

* **React.js**: Version 19.2.6 (functional component architecture, custom hooks, and memoization optimization).
* **JavaScript (ES6+)**: Module import/export structure, dynamic arrays mapping, and callback handling.
* **Vite**: Version 8.0.12 (superfast bundler and development build tool).
* **Tailwind CSS**: Version 3.4.17 (responsive grid layouts, class transitions, and custom spacing palettes).
* **dnd-kit**: Drag-and-drop primitives (`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`) for gesture and pointer interactions.
* **Lucide React**: Version 0.475.0 (modern stroke-based iconography).

## Project Structure

```bash
src/
├── assets/                 # App icons and graphics (Vite, React, and layout heroes)
├── components/             # Reusable UI component modules
│   ├── BoardColumn.jsx     # Columns container tracking category status lanes
│   ├── DashboardHeader.jsx # Brand status bar, progress indicators, and theme switches
│   ├── KanbanBoard.jsx     # Root controller for dnd-kit contexts and active sensors
│   ├── SearchFilterBar.jsx # Search inputs, keyboard listeners, and reset controllers
│   ├── TaskCardItem.jsx    # Draggable task cards with inline editors and delete controls
│   └── TaskCreationForm.jsx# Focus-controlled modal drawer to create new tasks
├── hooks/                  # Custom state orchestrations
│   └── usePersistentStorage.js # Syncs active task states and themes with localStorage
├── utils/                  # Helper utilities and styles mapping
│   └── taskUtilities.js    # Task ID generators, priority theme maps, and date formatters
├── App.css                 # Local component transition classes
├── App.jsx                 # Master application controller and layout orchestrator
├── index.css               # Tailwind directives, animations, and custom scrollbars
└── main.jsx                # Application bootstrap entrypoint
```

## Installation

To set up the project locally, clone the repository and run the package installer:

```bash
git clone <repository-url>
cd kanban-board
npm install
```

## Running the Project

Start the local development server:

```bash
npm run dev
```

Open your browser and navigate to the local server address (usually [http://localhost:5173](http://localhost:5173)).

## Build for Production

Compile and bundle the production-ready assets:

```bash
npm run build
```

The optimized code will be built inside the `dist/` directory, ready for deployment.

## Dependencies

Below are the primary dependencies used in the project:

* **@dnd-kit/core** (`^6.3.1`): Standardizes React drag-and-drop primitives.
* **@dnd-kit/sortable** (`^10.0.0`): Implements sortable algorithms and layout translations for columns.
* **@dnd-kit/utilities** (`^3.2.2`): CSS styles transformation builders and collision-detection helper wrappers.
* **lucide-react** (`^0.475.0`): Clean and minimalist UI icons.
* **react** & **react-dom** (`^19.2.6`): Standard framework libraries.

## Screenshots

Below is an overview of the Kanban Board workspace interface:

![ProDesk Kanban Workspace Header](src/assets/hero.png)

## Future Improvements

* **Multi-Board Views**: Support creating multiple distinct boards (e.g. Project A, Project B) selectable via a sidebar.
* **Assignees & Subtasks**: Enable task assignments to specific team members, track profile avatars, and outline subtask checklists.
* **Due Date Alerts**: Introduce calendar selectors for due dates and push system notifications as deadlines approach.
* **Drag-and-Drop Columns**: Expand dnd mechanics to allow reordering the columns themselves (e.g. moving Done to the middle lane).
