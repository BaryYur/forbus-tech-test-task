import React from "react";

import type { Pokemon } from "@/types";

import { usePokemonStore } from "@/store";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import * as Elements from "./elements";

interface PokemonCardProps {
  data: Pokemon;
  onOpenDetails: (pokemon: Pokemon) => void;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({
  data,
  onOpenDetails,
}) => {
  const likedPokemons = usePokemonStore((store) => store.likedPokemons);
  const toggleLike = usePokemonStore((store) => store.toggleLikePokemon);

  return (
    <Elements.PokemonCardRoot
      sx={{ borderRadius: "10px", cursor: "pointer" }}
      onClick={() => onOpenDetails(data)}
    >
      <Elements.CardHeader>
        <Elements.PokemonId>
          #{String(data.id).padStart(3, "0")}
        </Elements.PokemonId>
        <Elements.TypesList>
          {data.types.map((type, index) => (
            <Elements.TypeBadge key={index}>
              {type.type.name}
            </Elements.TypeBadge>
          ))}
        </Elements.TypesList>
      </Elements.CardHeader>

      <Elements.PokemonImageBox>
        {data.sprites.front_default ? (
          <Elements.PokemonImage
            src={data.sprites.front_default}
            alt={data.name}
          />
        ) : (
          <Elements.PokemonImageFallback>
            No image
          </Elements.PokemonImageFallback>
        )}
      </Elements.PokemonImageBox>

      <Elements.PokemonContent>
        <Elements.PokemonName>{data.name}</Elements.PokemonName>
        <Elements.PokemonMeta>
          {data.height / 10} m · {data.weight / 10} kg
        </Elements.PokemonMeta>
      </Elements.PokemonContent>

      <Elements.LikeButton
        variant="outlined"
        onClick={(event) => {
          event.stopPropagation();
          toggleLike(data);
        }}
      >
        {likedPokemons.some((pokemon) => pokemon.id === data.id) ? (
          <>
            <FavoriteIcon fontSize="small" /> Unlike
          </>
        ) : (
          <>
            <FavoriteBorderIcon fontSize="small" /> Like
          </>
        )}
      </Elements.LikeButton>
    </Elements.PokemonCardRoot>
  );
};
