/**
 * Local-first reading shelf & journal store for Ember & Ink.
 * Persists to localStorage under a versioned schema (`ember-ink-shelf-v1`)
 * so optional Supabase cloud sync can plug in cleanly later.
 */
export type ShelfStatus = 'want-to-read' | 'reading' | 'read' | 'dnf';

export interface JournalQuote {
  text: string;
  page?: string;
}

export interface BookJournal {
  quotes: JournalQuote[];
  lessons: string;
  vibeNote: string;
  tropes: string[];
  dnfReason?: string;
}

export interface ShelfBook {
  id: string;
  title: string;
  author: string;
  coverImage?: string;
  category: string;
  amazonUrl: string;
  reviewUrl?: string;
  status: ShelfStatus;
  starred: boolean;
  rating: number;
  moods: string[];
  journal: BookJournal;
  updatedAt: string;
  finishedAt?: string;
}

export interface ShelfStoreState {
  version: 1;
  books: ShelfBook[];
}

export const SHELF_STORAGE_KEY = 'ember-ink-shelf-v1';

export const MOODS = [
  'Cozy',
  'Heartbroken',
  'Hopeful',
  'Dark & Brooding',
  'Mind-Bending',
  'Escapist',
  'Motivating',
  'Nostalgic',
] as const;

export function inferMoods(category: string, tags: string[] = []): string[] {
  const hay = `${category} ${tags.join(' ')}`.toLowerCase();
  const out = new Set<string>();
  if (hay.includes('cozy') || hay.includes('comfort') || hay.includes('witch') || hay.includes('seasonal')) out.add('Cozy');
  if (hay.includes('tragic') || hay.includes('heartbreak') || hay.includes('grief') || hay.includes('poetry')) out.add('Heartbroken');
  if (hay.includes('hope') || hay.includes('self-help') || hay.includes('spiritual') || hay.includes('healing')) out.add('Hopeful');
  if (hay.includes('dark') || hay.includes('thriller') || hay.includes('horror') || hay.includes('gothic') || hay.includes('mystery')) out.add('Dark & Brooding');
  if (hay.includes('philosophy') || hay.includes('psychology') || hay.includes('existential') || hay.includes('twist') || hay.includes('nonfiction')) out.add('Mind-Bending');
  if (hay.includes('fantasy') || hay.includes('romantasy') || hay.includes('fae') || hay.includes('dragon') || hay.includes('romance')) out.add('Escapist');
  if (hay.includes('self-help') || hay.includes('habit') || hay.includes('productivity') || hay.includes('mindset') || hay.includes('stoic') || hay.includes('wealth')) out.add('Motivating');
  if (hay.includes('classic') || hay.includes('hindi') || hay.includes('historical') || hay.includes('memoir')) out.add('Nostalgic');
  if (out.size === 0) out.add('Escapist');
  return Array.from(out);
}

export function loadShelf(): ShelfStoreState {
  if (typeof window === 'undefined') return { version: 1, books: [] };
  try {
    const raw = window.localStorage.getItem(SHELF_STORAGE_KEY);
    if (!raw) return { version: 1, books: [] };
    const parsed = JSON.parse(raw) as ShelfStoreState;
    if (!parsed || !Array.isArray(parsed.books)) return { version: 1, books: [] };
    return { version: 1, books: parsed.books };
  } catch {
    return { version: 1, books: [] };
  }
}

export function saveShelf(state: ShelfStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify({ ...state, version: 1 }));
  } catch {}
}

export function upsertBook(state: ShelfStoreState, book: ShelfBook): ShelfStoreState {
  const idx = state.books.findIndex((b) => b.id === book.id);
  const next = [...state.books];
  if (idx >= 0) next[idx] = { ...book, updatedAt: new Date().toISOString() };
  else next.unshift({ ...book, updatedAt: new Date().toISOString() });
  const updated: ShelfStoreState = { version: 1, books: next };
  saveShelf(updated);
  return updated;
}

export function removeBook(state: ShelfStoreState, id: string): ShelfStoreState {
  const updated: ShelfStoreState = { version: 1, books: state.books.filter((b) => b.id !== id) };
  saveShelf(updated);
  return updated;
}

export function exportShelfJson(state: ShelfStoreState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedShelf(raw: string): ShelfStoreState | null {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.books)) return null;
    return { version: 1, books: parsed.books };
  } catch {
    return null;
  }
}
