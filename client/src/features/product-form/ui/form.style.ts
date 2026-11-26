import styled from "styled-components";

export const Field = styled.label`
  display: grid;
  gap: 6px;
  width: 100%;
  color: ${({ theme }) => theme.secondaryText};
  font-size: 12px;
  font-weight: 600;
  input, button { width: 100%; }
`;
