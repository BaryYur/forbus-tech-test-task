import { Card, Button } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";

import styled from "styled-components";

export const PokemonCardRoot = styled(Card)`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 8px;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const PokemonId = styled.span`
  font-weight: 700;
`;

export const TypesList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

export const TypeBadge = styled.li`
  padding: 2px 8px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.palette.primary.main};
  color: ${({ theme }) => theme.palette.primary.contrastText};
  font-size: 12px;
  line-height: 18px;
  text-transform: capitalize;
`;

export const PokemonImageBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 96px;
  border-radius: 10px;
  background-color: oklch(96.7% 0.003 264.542);
`;

export const PokemonImage = styled.img`
  object-fit: cover;
`;

export const PokemonImageFallback = styled.p`
  font-size: 12px;
`;

export const PokemonContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const PokemonName = styled.p`
  font-size: 18px;
  font-weight: 700;
  text-transform: capitalize;
`;

export const PokemonMeta = styled.p`
  font-size: 14px;
`;

export const LikeButton = muiStyled(Button)({
  textTransform: "capitalize",
  width: "80px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "center",
  gap: "4px",
});
