import { useQuery } from "@tanstack/react-query";

import { PokemonApiService } from "@/services";

type UseGetPokemonsParams = {
  search?: string;
  type?: string;
  limit: number;
  offset: number;
};

export const useGetPokemons = ({
  search,
  type,
  limit,
  offset,
}: UseGetPokemonsParams) => {
  return useQuery({
    queryFn: () =>
      PokemonApiService.getAllPokemons({
        search,
        type,
        limit,
        offset,
      }),
    queryKey: ["pokemons", search, type, limit, offset],
    staleTime: 5_000_000,
  });
};

export const useGetPokemonTypes = () => {
  return useQuery({
    queryFn: PokemonApiService.getPokemonTypes,
    queryKey: ["pokemon-types"],
    staleTime: 5_000_000,
  });
};
