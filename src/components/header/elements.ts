import styled from "styled-components";

export const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 10px;
  background-color: white;
  border-bottom: 1px solid oklch(87.2% 0.01 258.338);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  z-index: 2;

  & h2 {
    line-height: 35px;
    font-weight: 900;
    font-size: 22px;
  }

  & p {
    font-size: 12px;
    color: oklch(55.2% 0.016 285.938);
  }
`;
