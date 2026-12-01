# Student Management App

A lightweight, single-page student management application built with React, TypeScript, and Tailwind CSS. The project focuses on simple CRUD operations, a clean user interface, and browser-based data persistence without a backend.

## Features

Planned for the initial release:

- Add, view, edit, and delete student records.
- Delete all student records with confirmation.
- Save student data in browser localStorage.
- Add multiple students using a **Save and Add Another** option.
- Display student records in a clean, scrollable table.
- Use a centralized indigo and slate color theme.

## Tech Stack

- React — user interface and state management
- TypeScript — type safety
- Vite — development server and build tooling
- Tailwind CSS — styling
- localStorage — client-side persistence
- ESLint — code quality
- Prettier — code formatting

## Getting Started

Once the project has been initialized, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Planned Project Structure

```text
src/
├── components/    # Reusable UI components
├── constants/     # Shared text and configuration values
├── data/          # Optional sample data
├── hooks/         # Student management and persistence logic
├── types/         # TypeScript type definitions
├── root.app.tsx        # Main application
├── index.css      # Global styles and theme
└── root.main.tsx       # Application entry point
```

## Student Data Model

| Field      | Type   | Description                |
| ---------- | ------ | -------------------------- |
| id         | number | Unique internal identifier |
| name       | string | Student name               |
| rollNumber | number | Student roll number        |
| className  | string | Class or academic year     |

## Design and Architecture

The application uses a single-page layout with an expandable student form and a student table. React state manages the records during runtime, while localStorage preserves them across page reloads. UI components and business logic are kept separate, with no external state management library required.

Data is stored locally in the current browser and is not synchronized across devices. Clearing browser storage removes saved records.

## Future Enhancements

- Search and filtering
- Sorting by name or creation time
- Pagination
- Light and dark themes

## Project Status

In development. The initial scope and architecture have been defined; implementation and testing are pending.
