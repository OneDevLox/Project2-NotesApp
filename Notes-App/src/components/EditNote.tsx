import { XIcon } from "lucide-react";
import { useState, useEffect } from "react";
import type { Note } from "../App";

type EditNoteProps = {
  note: Note;
  onClose: () => void;
  onSave: (args: { updatedNote: Note; title: string; description: string }) => void;
};

const EditNote = ({ note, onClose, onSave }: EditNoteProps) => {
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  useEffect(() => {
    setTitle(note.title);
    setDescription(note.description);
  }, [note]);

  return (
    <div className="flex justify-center items-center fixed w-screen h-screen inset-0 bg-black/50 z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md gap-5 border">
        <div className="flex justify-between mb-5 border-b w-full">
          <h1>Edit the existing note</h1>
          <XIcon className="cursor-pointer" onClick={onClose} />
        </div>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="title">
              Enter the new title of the existing note
              <span className="text-red-200"> - 35 Characters Allowed</span>
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter the note's name"
              maxLength={35}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description">
              Enter the new description to the existing note
              <span className="text-red-200"> - 250 Characters Allowed</span>
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter your text here"
              maxLength={250}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex justify-end mt-4 gap-2">
            <button
              type="button"
              className="bg-red-500 text-white px-6 py-2 rounded-md"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="bg-green-500 text-white px-6 py-2 rounded-md"
              onClick={() => onSave({ updatedNote: note, title, description })}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditNote;