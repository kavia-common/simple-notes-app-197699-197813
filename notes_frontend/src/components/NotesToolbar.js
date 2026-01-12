import React, { useId } from "react";
import styles from "./NotesToolbar.module.css";

// PUBLIC_INTERFACE
export default function NotesToolbar({ searchQuery, onSearchQueryChange, sortOrder, onToggleSort }) {
  /** Toolbar providing live search/filter and sort toggle. */
  const searchId = useId();

  return (
    <section className={styles.toolbar} aria-label="Notes tools">
      <div className={styles.search}>
        <label className={styles.label} htmlFor={searchId}>
          Search notes
        </label>
        <input
          id={searchId}
          className={styles.input}
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          placeholder="Type to filter…"
        />
      </div>

      <div className={styles.sort}>
        <span className={styles.sortLabel} aria-hidden="true">
          Sort
        </span>
        <button type="button" className={styles.sortBtn} onClick={onToggleSort}>
          {sortOrder === "newest" ? "Newest first" : "Oldest first"}
        </button>
      </div>
    </section>
  );
}
