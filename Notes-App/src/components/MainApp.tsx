import { Edit } from "lucide-react";
import React, { useState } from "react";
import EditNote from "./EditNote";
import type { Note } from "../App";

type MainappProps = {
  noteState: Note[];
  editNote: (args: { updatedNote: Note; title: string; description: string }) => void;
};

const Mainapp = ({ noteState, editNote }: MainappProps) => {
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const filteredNotes = noteState.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 space-y-5">
      {/* Search Input */}
      <form className="flex flex-col sm:flex-row gap-3 w-full" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for your note"
          className="w-full border border-red-500 rounded-xl px-3 py-2 outline-none focus:-translate-y-1 duration-200"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <div key={note.id} className="relative border-2 p-5 rounded-lg break-words">
            <h1 className="mb-2 border-b">{note.title}</h1>
            <p className="text-xs">{note.description}</p>

            <Edit
              onClick={() => setEditingNote(note)}
              className="absolute top-2 right-2 w-5 h-5 cursor-pointer text-gray-600 hover:text-black hover:scale-105 duration-100"
            />
          </div>
        ))}
      </div>

      {/* EditNote Modal */}
      {editingNote && (
        <EditNote
          note={editingNote}
          onClose={() => setEditingNote(null)}
          onSave={({ updatedNote, title, description }) => {
            editNote({ updatedNote, title, description });
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
};

export default Mainapp;