import React from "react";

import { useGetPokemonTypes } from "@/hooks";

import { InputLabel, MenuItem } from "@mui/material";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

import * as Elements from "./elements";

type SearchFormProps = {
  values: {
    search: string;
    type: string;
  };
  onSearchChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
};

export const SearchForm = ({
  values,
  onSearchChange,
  onTypeChange,
  onSubmit,
  onReset,
}: SearchFormProps) => {
  const { data: pokemonTypes = [], isPending: isPokemonTypesPending } =
    useGetPokemonTypes();

  const handleChangeType = (event: SelectChangeEvent) => {
    onTypeChange(event.target.value as string);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSubmit();
  };

  return (
    <Elements.SearchPanel>
      <form onSubmit={handleSubmit}>
        <Elements.SearchControlsRow>
          <Elements.SearchField
            size="small"
            placeholder="Search by name or ID"
            value={values.search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <Elements.TypeFilterControl size="small">
            <InputLabel>Type</InputLabel>
            <Select
              label="Type"
              value={values.type}
              onChange={handleChangeType}
              disabled={isPokemonTypesPending}
              sx={{ textTransform: "capitalize" }}
              MenuProps={{
                autoFocus: false,
                disableAutoFocusItem: true,
                variant: "menu",
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "left",
                },
                transformOrigin: {
                  vertical: "top",
                  horizontal: "left",
                },
                slotProps: {
                  paper: {
                    style: {
                      maxHeight: 450,
                    },
                  },
                },
              }}
            >
              <MenuItem value="">All</MenuItem>
              {pokemonTypes.map((type, index) => (
                <MenuItem
                  key={index}
                  value={type}
                  sx={{ textTransform: "capitalize" }}
                >
                  {type}
                </MenuItem>
              ))}
            </Select>
          </Elements.TypeFilterControl>

          <Elements.FormButton type="submit" variant="contained" size="small">
            <SearchIcon fontSize="small" />
            Search
          </Elements.FormButton>

          <Elements.FormButton
            type="button"
            variant="outlined"
            size="small"
            onClick={onReset}
          >
            <RestartAltIcon fontSize="small" />
            Reset
          </Elements.FormButton>
        </Elements.SearchControlsRow>
      </form>
    </Elements.SearchPanel>
  );
};
