# To-Do List Application

A simple, beautiful **To-Do List** application built with **React** and **Vite**.  
Users can add, edit, delete, and mark tasks as completed.

---

## Features

- ✅ **Add** new to-do items
- ✏️ **Edit** existing to-do items (inline editing)
- 🗑️ **Delete** to-do items
- ☑️ **Mark tasks as completed** (checkbox toggle)
- 🔍 **Filter** tasks by All / Active / Completed
- 📊 **Stats bar** showing total, completed, and pending counts
- 🧹 **Clear completed** tasks in one click
- 📱 **Responsive** design — works on desktop and mobile

---

## Tech Stack

| Technology | Purpose             |
| ---------- | ------------------- |
| React      | UI library          |
| Vite       | Build tool / bundler|
| CSS        | Styling             |

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx      # App title, subtitle, and date
│   ├── ToDoList.jsx     # Renders to-do items dynamically via .map()
│   └── ToDoItem.jsx     # Single to-do item with toggle, edit, delete
├── App.jsx              # Root component — state & event handlers
├── App.css              # Component styles
├── index.css            # Global reset & design tokens
└── main.jsx             # Entry point
```

---

## How to Run the Application

### Prerequisites

- **Node.js** (v16 or higher) — [https://nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)

### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd react-assignment-1
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder.

---

## Component Overview

| Component    | Description                                                       |
| ------------ | ----------------------------------------------------------------- |
| `App`        | Root component. Manages state (`todos`, `inputValue`, `filter`). Passes functions as props. |
| `Header`     | Displays the app title, subtitle, and current date.               |
| `ToDoList`   | Receives the filtered `todos` array and renders each item using `.map()` with unique `key`. |
| `ToDoItem`   | Renders a single to-do. Handles toggle (checkbox), inline edit, and delete via props.        |

---

## License

This project is created for educational purposes as part of a React assignment.
