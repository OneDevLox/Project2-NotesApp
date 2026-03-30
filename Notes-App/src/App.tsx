import { useState } from "react";
import Mainapp from "./components/MainApp";
import Sidebar from "./components/Sidebar";

export type Note = {
  title: string;
  description: string;
  id: number;
};

const App = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  // Add a new note
  const addNote = (note: Note) => {
    setNotes((prev) => [
      ...prev,
      { ...note, id: Date.now() + Math.random() },
    ]);
  };

  // Edit an existing note
  const editNote = ({
    updatedNote,
    title,
    description,
  }: {
    updatedNote: Note;
    title: string;
    description: string;
  }) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === updatedNote.id
          ? { ...note, title, description }
          : note
      )
    );
  };

  return (
    <div className="min-h-screen min-w-screen bg-cover flex flex-col items-center space-y-5 p-10 bg-red-100 md:justify-between md:flex-row md:items-start">
      <Sidebar addNote={addNote} />
      <Mainapp noteState={notes} editNote={editNote} />
    </div>
  );
};

export default App;