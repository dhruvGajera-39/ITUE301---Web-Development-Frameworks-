# Practical 1 — Introduction to React and Component Architecture

A simple student portfolio built with **React** and **Vite**.

## Components

- `Header` receives `name` and `themeColor` props.
- `About` receives the student `name` prop.
- `Skills` receives a `skillList` array and renders it dynamically.
- `Projects` renders three practice projects.
- `NavBar` and `Footer` are reusable layout components.

## Supplementary problems completed

- Navigation links highlight the currently selected section.
- Skills are rendered dynamically from an array passed as props.
- Header text color is controlled through a `themeColor` prop.
- A `Projects` component displays three sample projects.

## Folder structure

```text
Practical-1/
├── src/components/
│   ├── About.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── NavBar.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── src/App.jsx
├── src/App.css
├── src/index.css
├── src/main.jsx
├── package.json
└── README.md
```

## Run the project

```bash
npm install
npm run dev
```
