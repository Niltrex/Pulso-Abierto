import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CryptoId } from '../types/crypto';
type FavoritesStore = { favorites: CryptoId[]; toggle: (id: CryptoId) => void };
export const useFavorites = create<FavoritesStore>()(persist((set) => ({
  favorites: [],
  toggle: (id) => set(state => ({ favorites: state.favorites.includes(id) ? state.favorites.filter(x => x !== id) : [...state.favorites, id] })),
}), { name: 'pulso-abierto-favoritos', partialize: state => ({ favorites: state.favorites }) }));
