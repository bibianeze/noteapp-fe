import { useState, useEffect } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import type { Note } from "./types/note";

const API_URL = "https://noteapp-be-2.onrender.com/api/notes";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const fetchNotes = async () => {
    try {
      const res = await axios.get<Note[]>(API_URL);
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff0f6] to-[#ffe0f0] p-6 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-pink-600 mb-8 animate-pulse">
        Fitness Notes
      </h1>
      <NoteForm
        editingNote={editingNote}
        onSaved={() => {
          setEditingNote(null);
          fetchNotes();
        }}
      />
      <NoteList
        notes={notes}
        onEdit={setEditingNote}
        onDelete={fetchNotes}
      />
    </div>
  );
}
