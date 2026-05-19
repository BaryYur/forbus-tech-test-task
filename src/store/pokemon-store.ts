import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Pokemon } from "@/types";

interface PokemonStore {
  likedPokemons: Pokemon[];
  toggleLikePokemon: (pokemon: Pokemon) => void;
}

export const usePokemonStore = create<PokemonStore>()(
  persist(
    (set) => ({
      likedPokemons: [],
      toggleLikePokemon: (pokemon: Pokemon) => {
        set((state) => {
          const isAlreadySelected = state.likedPokemons.some(
            (selectedPokemon) => selectedPokemon.id === pokemon.id,
          );

          return {
            likedPokemons: isAlreadySelected
              ? state.likedPokemons.filter(
                  (likedPokemon) => likedPokemon.id !== pokemon.id,
                )
              : [...state.likedPokemons, pokemon],
          };
        });
      },
    }),
    {
      name: "liked-pokemons",
      storage: {
        getItem: (name) => {
          try {
            const value = localStorage.getItem(name);

            return value ? JSON.parse(value) : null;
          } catch {
            try {
              localStorage.removeItem(name);
            } catch {}

            return null;
          }
        },
        setItem: (name, value) => {
          try {
            localStorage.setItem(name, JSON.stringify(value));
          } catch {}
        },
        removeItem: (name) => {
          try {
            localStorage.removeItem(name);
          } catch {}
        },
      },
    },
  ),
);
