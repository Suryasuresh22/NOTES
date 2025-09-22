import { useState, useEffect } from "react";
import AddNote from "./AddNote";
import NoteItem from "./NoteItem";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/notes")
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  const addNote = (title, content) => {
    const newNote = { id: Date.now(), title, content };
    fetch("http://127.0.0.1:8000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNote)
    }).then(() => setNotes([newNote, ...notes])); // newest on top
  };

  const deleteNote = (id) => {
    fetch(`http://127.0.0.1:8000/notes/${id}`, { method: "DELETE" })
      .then(() => setNotes(notes.filter(n => n.id !== id)));
  };

  const updateNote = (updatedNote) => {
    fetch(`http://127.0.0.1:8000/notes/${updatedNote.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote)
    }).then(() => setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n)));
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "50px auto",
      padding: "20px",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 2px 12px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>📝 My Notes App</h1>
      <AddNote addNote={addNote} />
      <div>
        {notes.length === 0 && <p style={{ textAlign: "center", color: "#555" }}>No notes yet. Add one!</p>}
        {notes.map(note => (
          <NoteItem
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            updateNote={updateNote}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
