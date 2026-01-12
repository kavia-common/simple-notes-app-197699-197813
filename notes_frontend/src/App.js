import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import NoteEditor from "./components/NoteEditor";
import NotesToolbar from "./components/NotesToolbar";
import NotesList from "./components/NotesList";
import { uuid } from "./utils/uuid";
import { loadNotes, saveNotes } from "./utils/storage";
import "./App.css";

function sortNotes(notes, sortOrder) {
  const sorted = [...notes].sort((a, b) => {
    if (sortOrder === "oldest") return a.createdAt - b.createdAt;
    return b.createdAt - a.createdAt; // newest
  });
  return sorted;
}

// PUBLIC_INTERFACE
export default function App() {
  /** Notes app root. Handles storage, search, and sorting; renders UI components. */
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"
  const [storageError, setStorageError] = useState(null);

  // Load on first mount
  useEffect(() => {
    const { notes: loaded, error } = loadNotes();
    if (error) setStorageError(error);

    if (loaded && loaded.length > 0) {
      setNotes(loaded);
      return;
    }

    // Seed/empty-state: keep actual notes empty but present a friendly prompt via empty state.
    setNotes([]);
  }, []);

  // Persist after any change (atomic write in helper)
  useEffect(() => {
    const { ok, error } = saveNotes(notes);
    if (!ok) setStorageError(error);
  }, [notes]);

  const filteredAndSortedNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? notes.filter((n) => n.content.toLowerCase().includes(q))
      : notes;

    return sortNotes(filtered, sortOrder);
  }, [notes, searchQuery, sortOrder]);

  const emptyMessage = useMemo(() => {
    if (notes.length === 0) {
      return "Add your first note above. Everything is saved locally in your browser.";
    }
    if (searchQuery.trim()) {
      return "No notes match your search. Try a different keyword.";
    }
    return "Add a note above to get started.";
  }, [notes.length, searchQuery]);

  // PUBLIC_INTERFACE
  const addNote = (content) => {
    /** Add a new note (trimmed content required). */
    const now = Date.now();
    const note = {
      id: uuid(),
      content,
      createdAt: now,
      updatedAt: now
    };
    setNotes((prev) => [note, ...prev]);
  };

  // PUBLIC_INTERFACE
  const updateNote = (id, newContent) => {
    /** Update an existing note by id (trimmed content required). */
    const trimmed = newContent.trim();
    if (!trimmed) return;

    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              content: trimmed,
              updatedAt: Date.now()
            }
          : n
      )
    );
  };

  // PUBLIC_INTERFACE
  const deleteNote = (id) => {
    /** Delete a note by id. */
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleSort = () => setSortOrder((s) => (s === "newest" ? "oldest" : "newest"));

  return (
    <div className="App">
      <Header />

      <main className="Main" aria-label="Notes app">
        {storageError ? (
          <div className="Banner" role="status" aria-live="polite">
            <div className="BannerTitle">Storage warning</div>
            <div className="BannerText">{storageError}</div>
          </div>
        ) : null}

        <NoteEditor onAddNote={addNote} />

        <NotesToolbar
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          sortOrder={sortOrder}
          onToggleSort={toggleSort}
        />

        <NotesList
          notes={filteredAndSortedNotes}
          onUpdateNote={updateNote}
          onDeleteNote={deleteNote}
          emptyMessage={emptyMessage}
        />
      </main>

      <footer className="Footer">
        <span className="FooterText">
          Tip: Add with <strong>Ctrl/Cmd + Enter</strong>, edit notes inline, and everything persists via{" "}
          <code>localStorage</code>.
        </span>
      </footer>
    </div>
  );
}
