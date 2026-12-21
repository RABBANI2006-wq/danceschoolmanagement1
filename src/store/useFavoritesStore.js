import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ---- Zustand ------------------------------------------------------------------
// No provider, no reducers: a hook that owns its state. `persist` mirrors it to
// localStorage so favourites survive a page refresh.
export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] })),
      isFavorite: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    { name: 'ds-favorites-v1' }
  )
);

// Selector helpers – subscribing to a slice keeps re-renders minimal.
export const selectFavoriteIds = (s) => s.ids;
export const selectFavoriteCount = (s) => s.ids.length;
