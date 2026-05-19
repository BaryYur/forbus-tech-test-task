import { Box, FormControl, TextField, Button } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";

import styled from "styled-components";

export const SearchPanel = styled(Box)`
  background-color: white;
  padding: 15px;
  border-radius: 12px;
`;

export const SearchControlsRow = styled(Box)`
  display: flex;
  gap: 16px;
  width: 100%;
  border-radius: 8px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }
`;

export const SearchField = styled(TextField)`
  width: 75%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const TypeFilterControl = styled(FormControl)`
  width: 230px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const FormButton = muiStyled(Button)({
  textTransform: "capitalize",
  width: "110px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "center",
  gap: "4px",
  fontWeight: "600",
  "@media (max-width: 768px)": {
    width: "100%",
  },
});
