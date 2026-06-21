# Kanban Board - Task Management App

A React + TypeScript kanban board app built with Vite, Tailwind CSS, and drag-and-drop support via `@dnd-kit`.

## Features

- Create, edit, and delete tasks
- Move tasks between columns using drag and drop
- Persist tasks in `localStorage`
- Global state managed with React Context
- Responsive UI styled with Tailwind CSS
- Task details displayed in a modal

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src
├── App.tsx
├── main.tsx
├── index.css
├── components
│   ├── Board.tsx
│   ├── Column.tsx
│   ├── Navbar.tsx
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   └── TaskModal.tsx
├── context
│   └── TaskContext.tsx
├── hooks
│   └── useLocalStorage.ts
└── utils
    └── constants.ts
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build the app for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks

## Deployment Notes

This app can be deployed to services such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages. After building with `npm run build`, deploy the generated `dist` folder.

## GitHub Repository

To publish the project to GitHub, create a repository and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/kanban-board.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Notes

- The app uses `localStorage` to keep tasks after browser refresh.
- The repository is configured as a private project by default in `package.json`.
