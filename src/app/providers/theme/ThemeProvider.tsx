import { ChakraProvider } from '@chakra-ui/react';

import { system } from '@/shared/config/theme';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
};
