import { useState } from "react";

export default function AddNote({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addNote(title, content);
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} style={{
      marginBottom: "20px",
      padding: "15px",
      borderRadius: "6px",
      backgroundColor: "#fff",
      boxShadow: "0 1px 6px rgba(0,0,0,0.1)"
    }}>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ddd"
        }}
      />
      <textarea
        placeholder="Enter note content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="3"
        style={{
          display: "block",
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ddd"
        }}
      />
      <button type="submit" style={{
        backgroundColor: "#28a745",
        color: "#fff",
        border: "none",
        padding: "8px 16px",
        borderRadius: "4px",
        cursor: "pointer"
      }}>
        💾 Save Note
      </button>
    </form>
  );
}
