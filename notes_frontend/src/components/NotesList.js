import React from "react";
import NoteCard from "./NoteCard";
import styles from "./NotesList.module.css";

// PUBLIC_INTERFACE
export default function NotesList({ notes, onUpdateNote, onDeleteNote, emptyMessage }) {
  /** Renders notes in a responsive grid; shows an empty state when needed. */
  if (notes.length === 0) {
    return (
      <section className={styles.empty} aria-label="No notes">
        <div className={styles.illustration} aria-hidden="true">
          <div className={styles.dot} />
          <div className={styles.paper}>
            <div className={styles.line} />
            <div className={styles.line} />
            <div className={styles.lineShort} />
          </div>
        </div>
        <h3 className={styles.emptyTitle}>Nothing here yet</h3>
        <p className={styles.emptyText}>{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className={styles.grid} aria-label="Notes list">
      {notes.map((n) => (
        <NoteCard key={n.id} note={n} onUpdateNote={onUpdateNote} onDeleteNote={onDeleteNote} />
      ))}
    </section>
  );
}
