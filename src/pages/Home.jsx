import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";
import useDebounce from "../hooks/useDebounce.js";
import SearchBar from "../components/SearchBar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

const sorters = {
  newest: (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  oldest: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
  title: (a, b) => a.title.localeCompare(b.title),
};

export default function Home() {
  const { notes, deleteNote, togglePin } = useNotes();
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [tag, setTag] = useState("all");
  const [sort, setSort] = useState("newest");
  const [noteToDelete, setNoteToDelete] = useState(null);

  const debouncedQuery = useDebounce(query, 250);

  // Keep the search term in the URL so it can be shared or bookmarked.
  useEffect(() => {
    if ((params.get("q") ?? "") !== debouncedQuery) {
      setParams(debouncedQuery ? { q: debouncedQuery } : {}, { replace: true });
    }
  }, [debouncedQuery, params, setParams]);

  const tags = useMemo(
    () => [...new Set(notes.map((n) => n.tag).filter(Boolean))].sort(),
    [notes]
  );

  // If the selected tag disappears (note deleted or edited), fall back to "all".
  useEffect(() => {
    if (tag !== "all" && !tags.includes(tag)) setTag("all");
  }, [tags, tag]);

  const visibleNotes = useMemo(() => {
    const term = debouncedQuery.trim().toLowerCase();
    return notes
      .filter((n) => tag === "all" || n.tag === tag)
      .filter(
        (n) =>
          !term ||
          n.title.toLowerCase().includes(term) ||
          n.content.toLowerCase().includes(term) ||
          n.tag.toLowerCase().includes(term)
      )
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return sorters[sort](a, b);
      });
  }, [notes, debouncedQuery, tag, sort]);

  const confirmDelete = () => {
    deleteNote(noteToDelete.id);
    setNoteToDelete(null);
  };

  return (
    <section>
      <div className="page-head">
        <h1>
          My Notes <span className="count">{notes.length}</span>
        </h1>
      </div>

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          aria-label="Filter by tag"
        >
          <option value="all">All tags</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort notes"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          message="Create your first note to get started."
          actionLabel="+ New Note"
          actionTo="/new"
        />
      ) : visibleNotes.length === 0 ? (
        <EmptyState
          title="No matching notes"
          message="Try a different search word or tag."
        />
      ) : (
        <div className="notes-grid">
          {visibleNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onTogglePin={togglePin}
              onDelete={setNoteToDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(noteToDelete)}
        title="Delete this note?"
        message={
          noteToDelete
            ? `"${noteToDelete.title || "Untitled note"}" will be permanently removed.`
            : ""
        }
        onConfirm={confirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />
    </section>
  );
}
