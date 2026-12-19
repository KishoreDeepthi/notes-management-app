import { useNavigate, useParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";
import NoteForm from "../components/NoteForm.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function EditNote() {
  const { id } = useParams();
  const { getNote, updateNote } = useNotes();
  const navigate = useNavigate();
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

  const handleSubmit = (data) => {
    updateNote(id, data);
    navigate(`/note/${id}`);
  };

  return (
    <section className="narrow">
      <h1>Edit Note</h1>
      <NoteForm initialNote={note} onSubmit={handleSubmit} submitLabel="Save changes" />
    </section>
  );
}
