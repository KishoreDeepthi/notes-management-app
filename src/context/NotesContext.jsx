import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const STORAGE_KEY = "notes-manager:notes";

const NotesContext = createContext(null);

const makeId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

// Shown only on the very first visit, when nothing is stored yet.
const welcomeNotes = () => {
  const now = new Date().toISOString();
  return [
    {
      id: makeId(),
      title: "Welcome to Notes Manager",
      content:
        "Create a note with the New Note button.\nClick a note to read it, or use Edit to change it.\nEverything is saved in your browser automatically.",
      tag: "Getting started",
      color: "yellow",
      pinned: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
};

const clean = (data) => ({
  title: data.title.trim(),
  content: data.content.trim(),
  tag: data.tag.trim(),
  color: data.color,
});

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, welcomeNotes);

  const addNote = useCallback(
    (data) => {
      const now = new Date().toISOString();
      const note = {
        id: makeId(),
        ...clean(data),
        pinned: false,
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev) => [note, ...prev]);
      return note.id;
    },
    [setNotes]
  );

  const updateNote = useCallback(
    (id, data) => {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === id
            ? { ...n, ...clean(data), updatedAt: new Date().toISOString() }
            : n
        )
      );
    },
    [setNotes]
  );

  const deleteNote = useCallback(
    (id) => setNotes((prev) => prev.filter((n) => n.id !== id)),
    [setNotes]
  );

  const togglePin = useCallback(
    (id) =>
      setNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
      ),
    [setNotes]
  );

  const getNote = useCallback((id) => notes.find((n) => n.id === id), [notes]);

  const value = useMemo(
    () => ({ notes, addNote, updateNote, deleteNote, togglePin, getNote }),
    [notes, addNote, updateNote, deleteNote, togglePin, getNote]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside <NotesProvider>");
  return ctx;
}
