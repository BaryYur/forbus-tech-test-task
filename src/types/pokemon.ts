export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  abilities: {
    ability: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
  sprites: {
    front_default: string | null;
  };
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface AllPokemonsData {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonByTypeResponse {
  pokemon: {
    pokemon: PokemonListItem;
  }[];
}

export interface PokemonTypesResponse {
  results: {
    name: string;
    url: string;
  }[];
}
