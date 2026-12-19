# Notes Manager

A responsive notes application built with **React.js (Vite)**, **React Router** and **Local Storage**.

## Features

- Create, view, edit and delete notes
- Search notes by title, content or tag (search term is kept in the URL)
- Filter by tag, sort by newest, oldest or title
- Pin important notes to the top
- Choose a color for each note
- Notes are saved automatically in the browser with Local Storage
- Delete confirmation dialog
- Responsive layout for phones, tablets and desktops

## Tech stack

React 18, React Router v6, Vite, JavaScript, HTML, CSS

## Concepts used

- **Hooks:** `useState`, `useEffect`, `useMemo`, `useContext`, `useCallback`, `useParams`, `useNavigate`, `useSearchParams`
- **Custom hooks:** `useLocalStorage`, `useDebounce`
- **Context API:** `NotesContext` holds notes and all CRUD actions
- **Reusable components:** `Navbar`, `SearchBar`, `NoteCard`, `NoteForm`, `ConfirmDialog`, `EmptyState`
- **Routing:** `/`, `/new`, `/note/:id`, `/edit/:id`, and a 404 page

## Project structure

```
src/
  components/   reusable UI pieces
  context/      NotesContext (state + actions)
  hooks/        useLocalStorage, useDebounce
  pages/        Home, NewNote, NoteDetail, EditNote, NotFound
  App.jsx       routes
  main.jsx      entry point
  index.css     styles
```

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## Deploying note

The app uses `BrowserRouter`. On static hosts such as GitHub Pages, either switch to `HashRouter` in `src/main.jsx` or add a redirect rule so deep links like `/note/123` work after a refresh.
