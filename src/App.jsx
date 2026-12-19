import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import NewNote from "./pages/NewNote.jsx";
import NoteDetail from "./pages/NoteDetail.jsx";
import EditNote from "./pages/EditNote.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewNote />} />
          <Route path="/note/:id" element={<NoteDetail />} />
          <Route path="/edit/:id" element={<EditNote />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">Notes are stored locally in your browser.</footer>
    </div>
  );
}
