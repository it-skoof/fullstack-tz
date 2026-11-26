import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-width: 320px;
    background: ${({ theme }) => theme.pageBg};
    color: ${({ theme }) => theme.defaultText};
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 14px;
  }
  button, input, select { font: inherit; }
  a { color: inherit; text-decoration: none; }
  .ag-root-wrapper {
    border: 0 !important;
    border-radius: 0 !important;
    background: transparent !important;
  }
  .ag-header {
    background: #fafbfc !important;
    border-bottom: 1px solid #e7e9f0 !important;
  }
  .ag-header-cell-text {
    color: #777e8d;
    font-size: 12px;
    font-weight: 600;
  }
  .ag-row { border-color: #f0f1f5 !important; }
  .ag-cell { display: flex; align-items: center; }
`;
