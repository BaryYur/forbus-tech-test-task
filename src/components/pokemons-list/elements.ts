import { Button } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";
import styled from "styled-components";

export const Container = styled.header`
  margin-top: 20px;
`;

export const PaginationBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
`;

export const PaginationSummary = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
`;

export const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: space-between;
  }
`;

export const List = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const SkeletonList = styled(List)``;

export const SkeletonCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid oklch(92.8% 0.006 264.531);
  background-color: white;
`;

export const NoItemsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 200px;

  & p {
    font-size: 14px;
  }
`;

export const PaginationButton = muiStyled(Button)({
  textTransform: "capitalize",
  width: "80px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "center",
  gap: "4px",
  fontWeight: "600",
  "@media (max-width: 600px)": {
    flex: 1,
    width: "100%",
  },
});
