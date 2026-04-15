import { useEffect, useState } from "react";
import API from "../api/axios";
import React from "react";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // GET NOTES
  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.log("GET ERROR:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ADD / UPDATE NOTE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/notes/${editId}`, {
          title,
          content,
        });
        setEditId(null);
      } else {
        await API.post("/notes", {
          title,
          content,
        });
      }

      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log("SUBMIT ERROR:", err.response?.data || err.message);
    }
  };

  // DELETE NOTE
  const handleDelete = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.log("DELETE ERROR:", err.response?.data || err.message);
    }
  };

  // EDIT NOTE
  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          My Notes
        </h2>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 mb-8 space-y-4"
        >
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            {editId ? "Update Note" : "Add Note"}
          </button>
        </form>

        {/* NOTES LIST */}
        <div className="space-y-4">
          {notes.map((note) => (
            <div
              key={note._id}
              className="bg-white border border-gray-200 shadow-md rounded-xl p-5"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {note.title}
              </h3>

              <p className="text-gray-600 mb-4">{note.content}</p>

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-4 py-2 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(note._id)}
                  className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
<button onClick={handleLogout}>
  Sign Out
</button>
      </div>
    </div>
  );
};

export default Notes;