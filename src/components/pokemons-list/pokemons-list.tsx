import React from "react";

import type { Pokemon } from "@/types";

import { PokemonCard } from "@/components";
import { Skeleton } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import * as Elements from "./elements";

interface PokemonsListProps {
  paginationInfo: {
    totalCount: number;
    currentPage: number;
    allPagesCount: number;
  };
  pokemons: Pokemon[];
  isPokemonsLoading: boolean;
  onPokemonSelect: (pokemon: Pokemon) => void;
  onNextChange: () => void;
  onPrevPage: () => void;
}

export const PokemonsList: React.FC<PokemonsListProps> = ({
  paginationInfo,
  pokemons,
  isPokemonsLoading,
  onPokemonSelect,
  onNextChange,
  onPrevPage,
}) => {
  const skeletonItems = Array.from({ length: 8 }, (_, index) => index);

  return (
    <Elements.Container>
      <Elements.PaginationBox>
        <Elements.PaginationSummary>
          Showing 24 of {paginationInfo.totalCount} results · page{" "}
          {paginationInfo.currentPage + 1} / {paginationInfo.allPagesCount}
        </Elements.PaginationSummary>

        <Elements.PaginationControls>
          <Elements.PaginationButton
            variant="outlined"
            disabled={paginationInfo.currentPage === 0}
            onClick={onPrevPage}
          >
            <KeyboardArrowLeftIcon fontSize="small" />
            Prev
          </Elements.PaginationButton>
          <Elements.PaginationButton
            variant="outlined"
            disabled={
              paginationInfo.currentPage === paginationInfo.allPagesCount - 1
            }
            onClick={onNextChange}
          >
            Next
            <KeyboardArrowRightIcon fontSize="small" />
          </Elements.PaginationButton>
        </Elements.PaginationControls>
      </Elements.PaginationBox>

      {!isPokemonsLoading && pokemons.length > 0 && (
        <Elements.List>
          {pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              data={pokemon}
              onOpenDetails={onPokemonSelect}
            />
          ))}
        </Elements.List>
      )}

      {isPokemonsLoading && (
        <Elements.SkeletonList>
          {skeletonItems.map((item) => (
            <Elements.SkeletonCard key={item}>
              <Skeleton variant="rounded" width="45%" height={24} />
              <Skeleton variant="rounded" width="100%" height={96} />
              <Skeleton variant="rounded" width="60%" height={26} />
              <Skeleton variant="rounded" width="50%" height={18} />
              <Skeleton variant="rounded" width={80} height={32} />
            </Elements.SkeletonCard>
          ))}
        </Elements.SkeletonList>
      )}

      <Elements.NoItemsContainer>
        {!isPokemonsLoading && pokemons.length === 0 && (
          <p>No pokemons found</p>
        )}
      </Elements.NoItemsContainer>
    </Elements.Container>
  );
};
