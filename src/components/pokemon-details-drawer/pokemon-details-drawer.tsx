import React from "react";

import type { Pokemon } from "@/types";

import { Button } from "@mui/material";
import LinearProgress from "@mui/material/LinearProgress";
import Divider from "@mui/material/Divider";

import * as Elements from "./elements";

interface PokemonDetailsDrawerProps {
  pokemon: Pokemon | null;
  isOpen: boolean;
  onClose: () => void;
}

const statLabels = [
  "HP",
  "Attack",
  "Defense",
  "Special Attack",
  "Special Defense",
  "Speed",
];
const maxStatValue = 255;

export const PokemonDetailsDrawer: React.FC<PokemonDetailsDrawerProps> = ({
  pokemon,
  isOpen,
  onClose,
}) => {
  return (
    <Elements.DetailsDrawer anchor="right" open={isOpen} onClose={onClose}>
      {pokemon && (
        <>
          <Elements.DrawerHeader>
            <Elements.DrawerTitleBlock>
              <Elements.PokemonNumber>
                #{String(pokemon.id).padStart(3, "0")}
              </Elements.PokemonNumber>
              <Elements.PokemonName>{pokemon.name}</Elements.PokemonName>
            </Elements.DrawerTitleBlock>

            <Button onClick={onClose} sx={{ textTransform: "capitalize" }}>
              Close
            </Button>
          </Elements.DrawerHeader>

          <Elements.PokemonImageBox>
            {pokemon.sprites.front_default ? (
              <Elements.PokemonImage
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
              />
            ) : (
              <p>No image</p>
            )}
          </Elements.PokemonImageBox>

          <Elements.TypesList>
            {pokemon.types.map((type) => (
              <Elements.TypeBadge key={type.type.name}>
                {type.type.name}
              </Elements.TypeBadge>
            ))}
          </Elements.TypesList>

          <Elements.StatsBox>
            <Elements.StatCard>
              <Elements.StatLabel>Height</Elements.StatLabel>
              <Elements.StatValue>{pokemon.height / 10} m</Elements.StatValue>
            </Elements.StatCard>
            <Elements.StatCard>
              <Elements.StatLabel>Weight</Elements.StatLabel>
              <Elements.StatValue>{pokemon.weight / 10} kg</Elements.StatValue>
            </Elements.StatCard>
            <Elements.StatCard>
              <Elements.StatLabel>Base XP</Elements.StatLabel>
              <Elements.StatValue>{pokemon.base_experience}</Elements.StatValue>
            </Elements.StatCard>
          </Elements.StatsBox>

          <Divider />

          <Elements.Section>
            <Elements.SectionTitle>Abilities</Elements.SectionTitle>
            <Elements.AbilitiesList>
              {pokemon.abilities.map(({ ability }) => (
                <Elements.AbilityBadge key={ability.name}>
                  {ability.name}
                </Elements.AbilityBadge>
              ))}
            </Elements.AbilitiesList>
          </Elements.Section>

          <Elements.Section>
            <Elements.SectionTitle>Stats</Elements.SectionTitle>
            <Elements.DetailedStatsList>
              {pokemon.stats.map((stat, index) => (
                <Elements.DetailedStatRow key={`${stat.base_stat}-${index}`}>
                  <Elements.DetailedStatHeader>
                    <Elements.DetailedStatLabel>
                      {statLabels[index] ?? `Stat ${index + 1}`}
                    </Elements.DetailedStatLabel>
                    <Elements.DetailedStatValue>
                      {stat.base_stat}
                    </Elements.DetailedStatValue>
                  </Elements.DetailedStatHeader>

                  <LinearProgress
                    variant="determinate"
                    sx={{ borderRadius: "10px", height: "8px" }}
                    value={(stat.base_stat / maxStatValue) * 100}
                  />
                </Elements.DetailedStatRow>
              ))}
            </Elements.DetailedStatsList>
          </Elements.Section>
        </>
      )}
    </Elements.DetailsDrawer>
  );
};
