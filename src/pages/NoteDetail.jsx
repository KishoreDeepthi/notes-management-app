import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";
import { formatDate } from "../components/NoteCard.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function NoteDetail() {
  const { id } = useParams();
  const { getNote, deleteNote, togglePin } = useNotes();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const note = getNote(id);

  if (!note) {
    return (
      <EmptyState
        title="Note not found"
        message="It may have been deleted."
        actionLabel="Back to notes"
        actionTo="/"
      />
    );
  }

  const handleDelete = () => {
    deleteNote(id);
    navigate("/", { replace: true });
  };

  return (
    <section className="narrow">
      <Link to="/" className="back-link">
        ← Back to notes
      </Link>

      <article className={`note-detail color-${note.color}`}>
        <div className="note-detail-head">
          <h1>{note.title || "Untitled note"}</h1>
          <button
            type="button"
            className={note.pinned ? "icon-btn pinned" : "icon-btn"}
            onClick={() => togglePin(id)}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
          >
            📌
          </button>
        </div>

        <div className="meta">
          {note.tag && <span className="tag">{note.tag}</span>}
          <span>Created {formatDate(note.createdAt)}</span>
          {note.updatedAt !== note.createdAt && (
            <span>Updated {formatDate(note.updatedAt)}</span>
          )}
        </div>

        <p className="note-text">{note.content || "No content"}</p>
      </article>

      <div className="form-actions">
        <button className="btn btn-danger" onClick={() => setConfirmOpen(true)}>
          Delete
        </button>
        <Link to={`/edit/${id}`} className="btn btn-primary">
          Edit
        </Link>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this note?"
        message="This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
