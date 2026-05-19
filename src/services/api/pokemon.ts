import { apiClient } from "@/lib";

import type {
  Pokemon,
  PokemonListItem,
  AllPokemonsData,
  PokemonByTypeResponse,
  PokemonTypesResponse,
} from "@/types";

type GetAllPokemonsParams = {
  search?: string;
  type?: string;
  limit: number;
  offset: number;
};

const extractPokemonIdFromUrl = (url: string) => {
  const matchedId = url.match(/\/pokemon\/(\d+)\/?$/);

  return matchedId?.[1] ?? "";
};

const matchesSearch = (pokemon: PokemonListItem, search: string) => {
  const pokemonId = extractPokemonIdFromUrl(pokemon.url);
  const isNumericSearch = /^\d+$/.test(search);

  if (isNumericSearch) {
    return pokemonId === search;
  }

  return pokemon.name.toLowerCase().includes(search);
};

const getAllPokemons = async ({
  search,
  type,
  limit,
  offset,
}: GetAllPokemonsParams) => {
  const normalizedSearch = search?.trim().toLowerCase() ?? "";
  const normalizedType = type?.trim().toLowerCase() ?? "";
  const hasFilters = Boolean(normalizedSearch || normalizedType);

  let count = 0;
  let pokemonList: PokemonListItem[] = [];

  if (normalizedType) {
    const response = await apiClient.get<PokemonByTypeResponse>(
      `/type/${normalizedType}`,
    );

    pokemonList = response.data.pokemon.map((item) => item.pokemon);
    count = pokemonList.length;
  } else if (normalizedSearch) {
    const response = await apiClient.get<AllPokemonsData>(
      "/pokemon?limit=2000",
    );

    pokemonList = response.data.results.filter((pokemon) =>
      matchesSearch(pokemon, normalizedSearch),
    );
    count = pokemonList.length;
  } else {
    const response = await apiClient.get<AllPokemonsData>(
      `/pokemon?limit=${limit}&offset=${offset}`,
    );

    pokemonList = response.data.results;
    count = response.data.count;
  }

  if (normalizedType && normalizedSearch) {
    pokemonList = pokemonList.filter((pokemon) =>
      matchesSearch(pokemon, normalizedSearch),
    );
    count = pokemonList.length;
  }

  const paginatedPokemonList = hasFilters
    ? pokemonList.slice(offset, offset + limit)
    : pokemonList;

  const pokemonResponses = await Promise.all(
    paginatedPokemonList.map(({ name }) =>
      apiClient.get<Pokemon>(`/pokemon/${name}`),
    ),
  );

  const pokemons = pokemonResponses.map(({ data }) => data);

  return {
    count,
    pokemons,
  };
};

const getPokemonTypes = async () => {
  const response = await apiClient.get<PokemonTypesResponse>("/type");

  return response.data.results
    .map((item) => item.name)
    .filter((name) => name !== "unknown" && name !== "shadow");
};

export const PokemonApiService = {
  getAllPokemons,
  getPokemonTypes,
};
