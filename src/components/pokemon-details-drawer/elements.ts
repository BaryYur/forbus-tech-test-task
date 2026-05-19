import { Drawer } from "@mui/material";

import styled from "styled-components";

export const DetailsDrawer = styled(Drawer)`
  & .MuiDrawer-paper {
    width: min(420px, 100vw);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
`;

export const DrawerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
`;

export const DrawerTitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const PokemonNumber = styled.span`
  font-size: 14px;
  color: oklch(55.2% 0.016 285.938);
`;

export const PokemonName = styled.h3`
  font-size: 28px;
  font-weight: 900;
  color: oklch(27.4% 0.006 286.033);
  text-transform: capitalize;
`;

export const TypesList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
`;

export const TypeBadge = styled.li`
  padding: 4px 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.palette.primary.main};
  color: ${({ theme }) => theme.palette.primary.contrastText};
  font-size: 12px;
  line-height: 18px;
  text-transform: capitalize;
`;

export const PokemonImageBox = styled.div`
  min-height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background-color: oklch(96.7% 0.003 264.542);
`;

export const PokemonImage = styled.img`
  width: 180px;
  height: 180px;
  object-fit: contain;
`;

export const StatsBox = styled.div`
  display: flex;
  gap: 12px;
`;

export const StatCard = styled.div`
  padding: 12px;
  border-radius: 10px;
`;

export const StatLabel = styled.p`
  font-size: 12px;
  color: oklch(55.2% 0.016 285.938);
`;

export const StatValue = styled.p`
  margin-top: 4px;
  font-size: 16px;
  font-weight: 700;
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const SectionTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
`;

export const AbilitiesList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
`;

export const AbilityBadge = styled.li`
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 13px;
  text-transform: capitalize;
  border: 1px solid lightgray;
`;

export const DetailedStatsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DetailedStatRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-bottom: 8px;
`;

export const DetailedStatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
`;

export const DetailedStatLabel = styled.span`
  font-size: 14px;
  color: oklch(55.2% 0.016 285.938);
`;

export const DetailedStatValue = styled.span`
  font-size: 14px;
  font-weight: 700;
`;
