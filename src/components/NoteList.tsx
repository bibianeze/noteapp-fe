
import axios from "axios";
import type { Note } from "../types/note";

const API_URL = "https://noteapp-be-2.onrender.com/api/notes";

interface Props {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: () => void;
}

export default function NoteList({ notes, onEdit, onDelete }: Props) {
  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      onDelete();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col gap-4">
      {notes.map((note) => (
        <div
          key={note._id}
          className="bg-white p-4 rounded-xl shadow-md flex justify-between items-start hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"
        >
          <div>
            <h2 className="font-bold text-primary text-lg">{note.title}</h2>
            <p className="text-gray-700">{note.content}</p>
          </div>
          <div className="flex flex-col gap-2 ml-4">
            <button
              onClick={() => onEdit(note)}
              className="text-white bg-gradient-to-r from-primary to-pink-600 px-3 py-1 rounded-full hover:scale-105 hover:shadow-lg transition transform duration-300"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(note._id)}
              className="text-white bg-red-500 px-3 py-1 rounded-full hover:scale-105 hover:shadow-lg transition transform duration-300"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
