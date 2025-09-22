import { useState } from "react";

export default function NoteItem({ note, deleteNote, updateNote }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = () => {
    if (!title.trim() || !content.trim()) return;
    updateNote({ ...note, title, content });
    setEditing(false);
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "8px",
      backgroundColor: "#fff",
      boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
    }}>
      {editing ? (
        <>
          <input 
            value={title} 
            onChange={e => setTitle(e.target.value)}
            style={{ display: "block", width: "100%", marginBottom: "8px", padding: "6px", borderRadius: "4px", border: "1px solid #ddd" }}
          />
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            rows="3"
            style={{ display: "block", width: "100%", marginBottom: "8px", padding: "6px", borderRadius: "4px", border: "1px solid #ddd" }}
          />
          <button onClick={handleUpdate} style={{
            backgroundColor: "#28a745",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            marginRight: "8px",
            cursor: "pointer"
          }}>Save</button>
          <button onClick={() => setEditing(false)} style={{
            backgroundColor: "#6c757d",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer"
          }}>Cancel</button>
        </>
      ) : (
        <>
          <h3 style={{ margin: "0 0 5px", color: "#007bff" }}>{note.title}</h3>
          <p style={{ margin: "0 0 10px", color: "#555" }}>{note.content}</p>
          <button onClick={() => setEditing(true)} style={{
            backgroundColor: "#ffc107",
            color: "#000",
            border: "none",
            padding: "6px 12px",
            marginRight: "8px",
            borderRadius: "4px",
            cursor: "pointer"
          }}>Edit</button>
          <button onClick={() => deleteNote(note.id)} style={{
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer"
          }}>Delete</button>
        </>
      )}
    </div>
  );
}
