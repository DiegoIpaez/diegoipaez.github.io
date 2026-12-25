import { MAX_ENTRIES } from '../constants/terminal.constant';

export type EntryKind = 'input' | 'output' | 'error' | 'notice';
export type Entry = { id: number; kind: EntryKind; text: string };

/** Adds to the log. Consecutive output grows the last entry. */
export function addEntry(
  entries: readonly Entry[],
  kind: EntryKind,
  text: string
): Entry[] {
  const last = entries.at(-1);
  if (last && kind === 'output' && last.kind === 'output') {
    return [...entries.slice(0, -1), { ...last, text: last.text + text }];
  }
  const id = last ? last.id + 1 : 0;
  return [...entries, { id, kind, text }].slice(-MAX_ENTRIES);
}
