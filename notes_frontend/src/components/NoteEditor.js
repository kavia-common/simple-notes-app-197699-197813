import React, { useId, useMemo, useState } from "react";
import styles from "./NoteEditor.module.css";

// PUBLIC_INTERFACE
export default function NoteEditor({ onAddNote }) {
  /** Controlled textarea for composing a new note. */
  const textareaId = useId();
  const [draft, setDraft] = useState("");

  const canAdd = useMemo(() => draft.trim().length > 0, [draft]);

  const add = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setDraft("");
  };

  const onKeyDown = (e) => {
    // Cmd/Ctrl + Enter to add quickly
    const isMod = e.metaKey || e.ctrlKey;
    if (isMod && e.key === "Enter") {
      e.preventDefault();
      add();
    }
  };

  return (
    <section className={styles.card} aria-label="Create a note">
      <div className={styles.headerRow}>
        <h2 className={styles.title}>New note</h2>
        <span className={styles.kbdHint} aria-hidden="true">
          Ctrl/Cmd + Enter
        </span>
      </div>

      <label className={styles.label} htmlFor={textareaId}>
        Note content
      </label>
      <textarea
        id={textareaId}
        className={styles.textarea}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Write something…"
        rows={4}
      />

      <div className={styles.actions}>
        <button type="button" className={styles.addBtn} onClick={add} disabled={!canAdd}>
          Add Note
        </button>
      </div>
    </section>
  );
}
