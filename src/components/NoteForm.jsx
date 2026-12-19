import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const COLORS = ["yellow", "green", "blue", "pink", "purple", "gray"];

const emptyNote = { title: "", content: "", tag: "", color: "yellow" };

/**
 * Reusable form for both creating and editing a note.
 * Pass `initialNote` to pre-fill it when editing.
 */
export default function NoteForm({ initialNote, onSubmit, submitLabel = "Save note" }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...emptyNote, ...initialNote });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() && !form.content.trim()) {
      setError("Please add a title or some content.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        value={form.title}
        onChange={handleChange}
        placeholder="Note title"
        maxLength={80}
        autoFocus
      />

      <label htmlFor="content">Content</label>
      <textarea
        id="content"
        name="content"
        rows={10}
        value={form.content}
        onChange={handleChange}
        placeholder="Write your note here..."
      />

      <label htmlFor="tag">Tag (optional)</label>
      <input
        id="tag"
        name="tag"
        type="text"
        value={form.tag}
        onChange={handleChange}
        placeholder="e.g. Work, Ideas, Personal"
        maxLength={24}
      />

      <fieldset className="color-picker">
        <legend>Color</legend>
        <div className="swatches">
          {COLORS.map((c) => (
            <label key={c} className={`swatch color-${c}`} title={c}>
              <input
                type="radio"
                name="color"
                value={c}
                checked={form.color === c}
                onChange={handleChange}
              />
              <span className="sr-only">{c}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="button" className="btn" onClick={() => navigate(-1)}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
