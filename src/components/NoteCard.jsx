import { Link } from "react-router-dom";

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function NoteCard({ note, onTogglePin, onDelete }) {
  return (
    <article className={`note-card color-${note.color}`}>
      <div className="note-card-top">
        {note.tag ? <span className="tag">{note.tag}</span> : <span />}
        <button
          type="button"
          className={note.pinned ? "icon-btn pinned" : "icon-btn"}
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? "Unpin note" : "Pin note"}
          title={note.pinned ? "Unpin" : "Pin"}
        >
          📌
        </button>
      </div>

      <Link to={`/note/${note.id}`} className="note-card-body">
        <h3>{note.title || "Untitled note"}</h3>
        <p>{note.content || "No content"}</p>
      </Link>

      <div className="note-card-footer">
        <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
        <div className="note-actions">
          <Link to={`/edit/${note.id}`} className="link-btn">
            Edit
          </Link>
          <button
            type="button"
            className="link-btn danger"
            onClick={() => onDelete(note)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
