/**
 * localStorage helpers with defensive error handling.
 */

const STORAGE_KEY = "notesApp.v1";

// PUBLIC_INTERFACE
export function loadNotes() {
  /** Load notes array from localStorage. Returns { notes, error } */
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { notes: null, error: null };

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { notes: null, error: "Stored notes were not an array; reset." };

    // Basic shape validation
    const sanitized = parsed
      .filter((n) => n && typeof n === "object")
      .map((n) => ({
        id: String(n.id ?? ""),
        content: String(n.content ?? ""),
        createdAt: Number(n.createdAt ?? Date.now()),
        updatedAt: Number(n.updatedAt ?? Date.now())
      }))
      .filter((n) => n.id && n.content.trim().length > 0);

    return { notes: sanitized, error: null };
  } catch (e) {
    return { notes: null, error: "Could not read notes from storage. Your browser may be blocking access." };
  }
}

// PUBLIC_INTERFACE
export function saveNotes(notes) {
  /** Save notes array to localStorage. Returns { ok, error } */
  try {
    const payload = JSON.stringify(notes);
    // Atomic-ish write: single setItem after serialization.
    window.localStorage.setItem(STORAGE_KEY, payload);
    return { ok: true, error: null };
  } catch (e) {
    return { ok: false, error: "Could not save notes (storage quota or privacy settings). Changes may not persist." };
  }
}

// PUBLIC_INTERFACE
export function clearNotes() {
  /** Clears the notes key from localStorage. Returns { ok, error } */
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ok: true, error: null };
  } catch (e) {
    return { ok: false, error: "Could not clear notes from storage." };
  }
}

export { STORAGE_KEY };
