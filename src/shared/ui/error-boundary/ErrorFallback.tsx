import { Flex, Text, Button } from '@chakra-ui/react';

import type { ErrorFallbackProps } from '@/shared/types/errorBoundary';

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ onReload }) => {
  return (
    <Flex height='100vh' align='center' justify='center' direction='column' bg='gray.100'>
      <Text fontSize='xl' mb={4} color='red.500'>
        Что-то пошло не так.
      </Text>
      <Button colorScheme='red' onClick={onReload}>
        Перезагрузить
      </Button>
    </Flex>
  );
};
