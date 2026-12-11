# Mindora Frontend

Early-access landing page for **Mindora**, a student AI study assistant for B.Tech students.

## Tech Stack

- **Vite** — fast development server and production bundler
- **React** — component-based UI (`src/components/`)
- **Tailwind CSS** — utility-first styling with `Plus Jakarta Sans`
- **React Router** — page routing (`/`, `/login`, `/signup`)

## How to Run Locally

Open a terminal in the `frontend` folder and run:

1. **Install dependencies:**

   ```bash
   npm install
   ```

   *What this does:* Downloads React, Vite, Tailwind CSS, and React Router into `node_modules/` so the project can run locally.

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   *What this does:* Starts the local Vite server and gives you a `http://localhost:5173` link to preview the site in your browser with automatic reload when you edit files.

3. **Build for production (optional check):**

   ```bash
   npm run build
   ```

   *What this does:* Compiles and optimizes the React app into static files inside `dist/` to verify there are no build errors.
