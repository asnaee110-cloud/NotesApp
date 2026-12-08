
import { useState } from "react";

import Header from "./Components/Header";
import NoteCreation from "./Components/NoteCreation";
import NoteList from "./Components/NoteList";
import SearchBar from "./Components/SearchBar";

import { useNotes } from "./Context/NotesContext";

function App() {
  const {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    toggleArchive,
    searchNotes,
  } = useNotes();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showArchived, setShowArchived] = useState(false);

  // Create a new note
  function addNote(note) {
   return createNote(note);
  }

  // Update an existing note
  function handleUpdate(updatedNote) {
   return  updateNote(updatedNote.id, updatedNote);
  }

  // Pin or unpin a note
  function togglePin(id) {
    const note = notes.find(
      (item) => String(item.id) === String(id)
    );

    if (note) {
      updateNote(id, { pinned: !note.pinned });
    }
  }

  // Search and filter notes
  let filteredNotes = searchNotes(search).filter(
    (note) => note.archived === showArchived
  );

  // Sort notes
  filteredNotes.sort((a, b) => {
    if (a.pinned !== b.pinned) {
      return Number(b.pinned) - Number(a.pinned);
    }

    if (sortBy === "title") {
      return (a.title || "").localeCompare(b.title || "");
    }

    if (sortBy === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-6xl space-y-8 p-5 sm:p-8">

        <Header />

        <NoteCreation
          notes={notes}
          onAddNote={addNote}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          showArchived={showArchived}
          setShowArchived={setShowArchived}
        />

        {loading ? (
          <p className="text-center text-gray-500">
            Loading notes...
          </p>
        ) : error ? (
          <p className="text-center text-red-500">
            {error}
          </p>
        ) : (
          <NoteList
            notes={filteredNotes}
            onUpdate={handleUpdate}
            onDelete={deleteNote}
            onPin={togglePin}
            onArchive={toggleArchive}
          />
        )}

      </div>
    </main>
  );
}

export default App;
