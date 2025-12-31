import React, { useState, useEffect } from "react";
import axios from "axios";
import type { Note } from "../types/note";

const API_URL = "https://noteapp-be-2.onrender.com/api/notes";

interface Props {
  editingNote: Note | null;
  onSaved: () => void;
}

export default function NoteForm({ editingNote, onSaved }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingNote) {
        await axios.put(`${API_URL}/${editingNote._id}`, { title, content });
      } else {
        await axios.post(API_URL, { title, content });
      }
      setTitle("");
      setContent("");
      onSaved();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md mb-6 hover:shadow-2xl transition-shadow duration-300"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Title"
        className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary transition"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Content"
        className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary transition"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-primary to-pink-600 text-white px-6 py-2 rounded-full hover:scale-105 hover:shadow-xl transition transform duration-300 w-full"
      >
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}
