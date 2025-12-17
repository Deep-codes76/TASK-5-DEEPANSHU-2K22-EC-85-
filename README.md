# Dynamic Form Builder

A dynamic, recursive form builder built using **React** with a **Node.js + Express** backend.  
The application allows users to create hierarchical forms with conditional logic, where follow-up questions appear based on True/False answers.

---

## Features

- Create and delete form questions dynamically
- Support for **nested (hierarchical) questions**
- Conditional follow-up questions for **True/False** inputs
- Recursive rendering using reusable React components
- Drag-and-drop reordering of questions
- Persistent form state using **localStorage**
- Preview form structure in JSON and hierarchical view
- Clean separation of frontend and backend logic

---

## Tech Stack

### Frontend
- React (TypeScript)

- React Query
- Framer Motion (animations & reordering)
- Tailwind CSS + shadcn/ui components

### Backend
- Node.js
- Express
- Vite

---


---

## How It Works

- The form is represented as a **recursive tree structure**.
- Each question is a node that can contain child questions.
- Boolean questions store an `answer` field (`true` or `false`).
- Nested questions are rendered **only when the parent boolean question is answered `true`**.
- All form logic (add, update, delete, reorder) is handled immutably via a custom React hook.
- Form state is persisted in `localStorage`, so progress is not lost on refresh.
- The Express backend serves the frontend and provides a scalable foundation for future APIs or persistence.

---

## Running the Project Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Steps

```bash
npm install
npm run dev

Open the app in your browser at:
http://localhost:5000

