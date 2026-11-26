import styled from "styled-components";

export const Page = styled.main`
  padding: 34px 38px 40px;
  min-width: 0;
  width: 100%;
  @media (max-width: 760px) { padding: 24px 16px 32px; }
`;

export const Panel = styled.div`
  padding: 0 !important;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderColor};
`;
export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  flex-wrap: wrap;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
`;
export const ErrorText = styled.div`
  margin: 16px 20px;
  padding: 12px 14px;
  color: ${({ theme }) => theme.primaryText};
  background: #fff1f1;
  border-radius: 8px;
`;