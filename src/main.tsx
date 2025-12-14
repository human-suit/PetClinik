// main.tsx
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';

import { system } from './shared/config/theme';
import { MainRoutes } from './app/routes/mainRoutes';
import './app/styles/index.css';
import { StoreProvider } from './app/providers/store/StoreProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <NextThemes attribute='class' defaultTheme='system' enableSystem storageKey='sweetpet-theme'>
    <ChakraProvider value={system}>
      <StoreProvider>
        <RouterProvider router={MainRoutes} />
      </StoreProvider>
    </ChakraProvider>
  </NextThemes>
);
