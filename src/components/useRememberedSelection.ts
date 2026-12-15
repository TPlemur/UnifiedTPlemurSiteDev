import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Remembers which of a list of options (carousel card, tab, ...) was selected, so it
 * comes back to the same one after navigating away and back, or after the component
 * is unmounted (e.g. a carousel inside a tab that was switched away from).
 *
 * Stored client-side in sessionStorage, so it works on a fully static host:
 * it lasts for the browser tab's session and is cleared when the tab is closed.
 *
 * The selection is remembered by its label rather than its position, so reordering
 * or adding options doesn't send a returning visitor to the wrong one.
 */

function readStorage(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null; // storage blocked (e.g. some private-browsing modes)
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // storage blocked or full: just don't remember
  }
}

/**
 * @param kind       What is being remembered ('carousel', 'tab', ...); keeps the keys apart.
 * @param labels     Labels of the options, in order (card titles, tab labels, ...).
 * @param storageKey Optional explicit key. By default the key is the page path plus the
 *                   labels, which is unique for every carousel and tab bar on this site.
 * @returns          [selected index, setter], like useState.
 */
export function useRememberedSelection(kind: string, labels: string[], storageKey?: string) {
  const { pathname } = useLocation();
  const key = `${kind}:${storageKey ?? `${pathname}|${labels.join('|')}`}`;

  const [index, setIndex] = useState(() => {
    const saved = readStorage(key);
    const found = saved === null ? -1 : labels.indexOf(saved);
    return found >= 0 ? found : 0;
  });

  const selectedLabel = labels[index];

  useEffect(() => {
    if (selectedLabel !== undefined) writeStorage(key, selectedLabel);
  }, [key, selectedLabel]);

  return [index, setIndex] as const;
}
