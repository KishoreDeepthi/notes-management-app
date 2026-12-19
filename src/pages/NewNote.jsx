import { useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";
import NoteForm from "../components/NoteForm.jsx";

export default function NewNote() {
  const { addNote } = useNotes();
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    const id = addNote(data);
    navigate(`/note/${id}`);
  };

  return (
    <section className="narrow">
      <h1>New Note</h1>
      <NoteForm onSubmit={handleSubmit} submitLabel="Create note" />
    </section>
  );
}
