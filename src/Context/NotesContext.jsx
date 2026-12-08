
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET: Fetch all notes
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/notes");

      setNotes(response.data);
    } catch (err) {
      setError("Failed to fetch notes");
      toast.error("Unable to load notes");
    } finally {
      setLoading(false);
    }
  };

  // POST: Create a new note
  
const createNote = async (note) => {
  try {
    setLoading(true);
    setError(null);

    const newNote = {
      ...note,
      archived: false,
      stock: note.stock ?? 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const response = await api.post("/notes", newNote);

    setNotes((prevNotes) => [
      ...prevNotes,
      response.data,
    ]);

    toast.success("Note created successfully");

    return response.data;

  } catch (err) {
    setError("Failed to create note");
    toast.error("Unable to create note");
    return null;

  } finally {
    setLoading(false);
  }
};


  // PATCH: Update an existing note
  const updateNote = async (id, updates) => {
    try {
      setLoading(true);
    setError(null);

      const updatedData = {
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      const response = await api.patch(`/notes/${id}`, updatedData);

      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          String(note.id) === String(id) ? response.data : note
        )
      );

      toast.success("Note updated successfully");

      return response.data;
    } catch (err) {
      setError("Failed to update note");
      toast.error("Unable to update note");
      return null;
    }finally {
    setLoading(false);
  }
  };

  // DELETE: Delete a note
  const deleteNote = async (id) => {
    try {
      setLoading(true);
    setError(null);

      await api.delete(`/notes/${id}`);

      setNotes((prevNotes) =>
        prevNotes.filter((note) => String(note.id) !== String(id))
      );

      toast.success("Note deleted successfully");
    } catch (err) {
      setError("Failed to delete note");
      toast.error("Unable to delete note");
    } finally {
    setLoading(false);
  }
  };

  // PATCH: Toggle archive status
  const toggleArchive = async (id) => {
  try {
     setLoading(true);
    setError(null);
    
    const note = notes.find(
      (item) => String(item.id) === String(id)
    );

    if (!note) return;

    const response = await api.patch(`/notes/${id}`, {
      archived: !note.archived,
      updatedAt: new Date().toISOString(),
    });

    setNotes((prevNotes) =>
      prevNotes.map((item) =>
        String(item.id) === String(id)
          ? response.data
          : item
      )
    );

    toast.success(
      note.archived
        ? "Note unarchived"
        : "Note archived"
    );

  } catch (err) {
    setError("Failed to archive note");
    toast.error("Unable to archive note");
  }finally {
    setLoading(false);
  }
};

  // Search notes
  const searchNotes = (query) => {
    const searchTerm = query.toLowerCase().trim();

    if (!searchTerm) return notes;

    return notes.filter((note) => {
      return (
        note.title?.toLowerCase().includes(searchTerm) ||
        note.content?.toLowerCase().includes(searchTerm) ||
        note.tags?.some((tag) =>
          tag.toLowerCase().includes(searchTerm)
        )
      );
    });
  };

  // Fetch notes when application starts
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        searchNotes,
        fetchNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

// Custom hook to access NotesContext

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error(
      "useNotes must be used inside NotesProvider"
    );
  }

  return context;
}