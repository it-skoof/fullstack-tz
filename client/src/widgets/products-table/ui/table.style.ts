import { Flex } from "@radix-ui/themes";
import styled from "styled-components";

export const TableContainer = styled.div`
  max-height: 600px;
  overflow-y: auto;
  overflow-x: auto;
  position: relative;

  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid var(--gray-4);
    font-size: 11px;
  }

  tbody tr:hover {
    background: var(--gray-a2);
  }
`;

export const TableHead = styled.thead`
    position: sticky;
    top: 0;
    z-index: 1;
    background: white;
    user-select: none;
    th{
      position: relative;
      padding: 12px 16px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }

`
export const ResizeTrigger = styled.span`
  position: absolute;
  right: 0;
  display: block;
  width: 4px;
  border-right: 1px solid ${p => p.theme.borderColor};
  height: 100%;
  top: 0;
  cursor: resize-x;
`
export const ProductName = styled(Flex).attrs({direction: 'column'})`
  font-weight: 500;
`
export const Muted = styled.span`
  color: ${p => p.theme.secondaryText};
`

export const LoadingMore = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 16px;
`;