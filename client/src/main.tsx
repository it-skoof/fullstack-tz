import React from 'react';
import ReactDOM from 'react-dom/client';
import { Theme } from '@radix-ui/themes';
import { ThemeProvider } from 'styled-components';
import { App } from '@/app/App';
import { theme } from '@/shared/config/theme';
import { GlobalStyles } from '@/app/styles/GlobalStyles';
import '@radix-ui/themes/styles.css';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './shared/api/client';

;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <Theme>
        <GlobalStyles />
        <App />
      </Theme>
    </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
