import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./NoteCard.module.css";

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleString();
  } catch {
    return "";
  }
}

// PUBLIC_INTERFACE
export default function NoteCard({ note, onUpdateNote, onDeleteNote }) {
  /** Individual note card with view/edit/delete interactions. */
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(note.content);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Keep draft in sync when note changes, unless currently editing.
    if (!isEditing) setDraft(note.content);
  }, [note.content, isEditing]);

  useEffect(() => {
    if (isEditing) textareaRef.current?.focus();
  }, [isEditing]);

  const metaText = useMemo(() => {
    const created = formatTime(note.createdAt);
    const updated = note.updatedAt && note.updatedAt !== note.createdAt ? formatTime(note.updatedAt) : null;
    return updated ? `Created ${created} • Updated ${updated}` : `Created ${created}`;
  }, [note.createdAt, note.updatedAt]);

  const startEdit = () => setIsEditing(true);

  const cancelEdit = () => {
    setDraft(note.content);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (!trimmed) return; // prevent empty notes
    onUpdateNote(note.id, trimmed);
    setIsEditing(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
      return;
    }
    const isMod = e.metaKey || e.ctrlKey;
    if (isMod && e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    }
  };

  const requestDelete = () => {
    const ok = window.confirm("Delete this note? This cannot be undone.");
    if (!ok) return;
    onDeleteNote(note.id);
  };

  return (
    <article className={styles.card} aria-label="Note">
      <div className={styles.topRow}>
        <div className={styles.meta} title={metaText}>
          {metaText}
        </div>

        <div className={styles.actions}>
          {!isEditing ? (
            <button type="button" className={styles.iconBtn} onClick={startEdit}>
              Edit
            </button>
          ) : (
            <>
              <button type="button" className={styles.primaryBtn} onClick={saveEdit} disabled={!draft.trim()}>
                Save
              </button>
              <button type="button" className={styles.iconBtn} onClick={cancelEdit}>
                Cancel
              </button>
            </>
          )}

          <button type="button" className={styles.dangerBtn} onClick={requestDelete}>
            Delete
          </button>
        </div>
      </div>

      {!isEditing ? (
        <p className={styles.content}>{note.content}</p>
      ) : (
        <div className={styles.editArea}>
          <label className={styles.srOnly} htmlFor={`edit-${note.id}`}>
            Edit note
          </label>
          <textarea
            id={`edit-${note.id}`}
            ref={textareaRef}
            className={styles.textarea}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            rows={5}
          />
          <div className={styles.editHint} aria-hidden="true">
            Save: Ctrl/Cmd + Enter • Cancel: Esc
          </div>
        </div>
      )}
    </article>
  );
}
