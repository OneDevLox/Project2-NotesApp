import { PlusCircle, XIcon } from "lucide-react";
import { useState } from "react";

type Note = {
  title: string;
  description: string;
  id: number;
};

type SidebarProps = {
  addNote: (note: Note) => void;
};

const Sidebar = ({ addNote }: SidebarProps) => {
  const [showAdd, setShowAdd] = useState(false);

  // <-- Add state for the form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div>
      <button
        onClick={() => setShowAdd(true)}
        className="cursor-pointer hover:scale-105 duration-200 text-3xl flex flex-row justify-center items-center text-center space-x-2"
      >
        <PlusCircle size={30} />
        <span className="text-gray-400/50 text-xl"> - Add note</span>
      </button>

      {showAdd && (
        <div className="flex justify-center items-center fixed w-screen h-screen inset-0 bg-white/70 z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md gap-5 border">
            <div className="flex justify-between mb-5 border-b w-full">
              <h1>Add a new note</h1>
              <XIcon
                className="cursor-pointer"
                onClick={() => setShowAdd(false)}
              />
            </div>
            <form className="flex justify-center flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="title">
                  Enter the title of the note
                  <span className="text-red-200"> - 35 Characters Allowed</span>
                </label>
                <input
                  id="title"
                  value={title} // <-- controlled input
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  placeholder="Enter the note's name"
                  maxLength={35}
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="description">
                  Enter the description
                  <span className="text-red-200"> - 250 Characters Allowed</span>
                </label>
                <textarea
                  id="description"
                  value={description} // <-- controlled input
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter your text here"
                  maxLength={250}
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex justify-center mt-4">
                <button
                  type="button" // prevent form submission reload
                  onClick={() => {
                    addNote({
                      title,
                      description,
                      id: 0, // will be overwritten in addNote
                    });
                    setShowAdd(false);
                    setTitle(""); // clear form
                    setDescription("");
                  }}
                  className="bg-red-500 text-white px-6 py-2 rounded-md"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;