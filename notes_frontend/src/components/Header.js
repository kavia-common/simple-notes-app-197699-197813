import React from "react";
import styles from "./Header.module.css";

// PUBLIC_INTERFACE
export default function Header() {
  /** App header/top bar. */
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand} aria-label="Simple Notes">
          <span className={styles.mark} aria-hidden="true">
            Notes
          </span>
          <span className={styles.title}>Simple Notes</span>
        </div>

        <div className={styles.hint}>
          <span className={styles.badge}>Local</span>
          <span className={styles.hintText}>Saved in your browser</span>
        </div>
      </div>
    </header>
  );
}
