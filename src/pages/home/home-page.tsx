import { useEffect, useState, useRef } from "react";

import { useGetPokemons } from "@/hooks";
import type { Pokemon } from "@/types";

import {
  Header,
  PokemonDetailsDrawer,
  PokemonsList,
  SearchForm,
} from "@/components";

import { Container } from "@mui/material";

import * as Elements from "./elements";

export const HomePage = () => {
  const [paginationInfo, setPaginationInfo] = useState({
    totalCount: 0,
    currentPage: 0,
    allPagesCount: 1,
  });
  const [formData, setFormData] = useState({
    search: "",
    type: "",
  });
  const [searchData, setSearchData] = useState({
    search: "",
    type: "",
  });
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const hasOpenedSearch = useRef(false);

  const {
    data: pokemonsData,
    isPending: isPokemonsPending,
    isRefetching: isPokemonsRefetching,
    isError: isPokemonsError,
    error: pokemonsError,
  } = useGetPokemons({
    search: searchData.search,
    type: searchData.type,
    limit: 24,
    offset: paginationInfo.currentPage * 24,
  });

  const handleReset = () => {
    setPaginationInfo((prevState) => ({
      ...prevState,
      currentPage: 0,
    }));
    setFormData({
      search: "",
      type: "",
    });
    setSearchData({
      search: "",
      type: "",
    });
    hasOpenedSearch.current = false;
  };

  const handleNextPage = () => {
    if (paginationInfo.allPagesCount - 1 > paginationInfo.currentPage) {
      setPaginationInfo({
        ...paginationInfo,
        currentPage: paginationInfo.currentPage + 1,
      });
    }
  };

  const handlePrevPage = () => {
    if (paginationInfo.currentPage > 0) {
      setPaginationInfo({
        ...paginationInfo,
        currentPage: paginationInfo.currentPage - 1,
      });
    }
  };

  useEffect(() => {
    if (pokemonsData) {
      setPaginationInfo((prevPagination) => ({
        ...prevPagination,
        totalCount: pokemonsData.count,
        allPagesCount: Math.ceil(pokemonsData.count / 24),
      }));

      if (
        searchData.search.trim() &&
        !hasOpenedSearch.current &&
        pokemonsData.pokemons.length > 0
      ) {
        setSelectedPokemon(pokemonsData.pokemons[0]);
        hasOpenedSearch.current = true;
      }
    }
  }, [pokemonsData, searchData.search]);

  if (isPokemonsError) {
    return <div>Error: {pokemonsError.message}</div>;
  }

  return (
    <>
      <Header />
      <Elements.Main>
        <Container>
          <SearchForm
            values={formData}
            onSearchChange={(value) =>
              setFormData((prevState) => ({
                ...prevState,
                search: value,
              }))
            }
            onTypeChange={(value) =>
              setFormData((prevState) => ({
                ...prevState,
                type: value,
              }))
            }
            onSubmit={() => {
              setPaginationInfo((prevState) => ({
                ...prevState,
                currentPage: 0,
              }));
              setSearchData(formData);
              hasOpenedSearch.current = false;
            }}
            onReset={handleReset}
          />
          <PokemonsList
            paginationInfo={paginationInfo}
            pokemons={pokemonsData?.pokemons ?? []}
            isPokemonsLoading={isPokemonsPending || isPokemonsRefetching}
            onPokemonSelect={setSelectedPokemon}
            onNextChange={handleNextPage}
            onPrevPage={handlePrevPage}
          />
          <PokemonDetailsDrawer
            pokemon={selectedPokemon}
            isOpen={selectedPokemon !== null}
            onClose={() => setSelectedPokemon(null)}
          />
        </Container>
      </Elements.Main>
    </>
  );
};
