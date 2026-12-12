const STORAGE_KEY = "portfolio:kitten";

let preference: boolean | null = null;
const listeners = new Set<() => void>();

function read(): boolean {
  if (preference !== null) {
    return preference;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "on") {
      preference = true;
    } else if (stored === "off") {
      preference = false;
    } else {
      const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const narrow = window.matchMedia("(max-width: 767px)").matches;
      // Default: on for a normal pointer and motion setup, off otherwise.
      preference = !quiet && !narrow;
    }
  } catch {
    preference = true;
  }

  return preference;
}

export function subscribeKittenPreference(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getKittenPreference() {
  return read();
}

export function getServerKittenPreference() {
  return false;
}

/** Stores the visitor's choice so it survives reloads and navigation. */
export function setKittenPreference(value: boolean) {
  preference = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
  } catch {
    // Private mode: the choice simply does not persist.
  }
  listeners.forEach((listener) => listener());
}
