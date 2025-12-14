import { Outlet } from 'react-router-dom';
import { Flex, Box } from '@chakra-ui/react';

import AppFooter from './AppFooter';
import AppHeader from './AppHeader';

import Sidebar from '@/widgets/sidebar/Sidebar';

const AppLayout = () => {
  return (
    <>
      <Flex minHeight='100vh'>
        {/* Левая часть: Sidebar */}
        <Box>
          <Sidebar />
        </Box>
        {/* Правая часть: остальные элементы */}
        <Flex direction='column' flex='1'>
          <AppHeader />
          <Box flex='1'>
            <Outlet />
          </Box>
          <AppFooter />
        </Flex>
      </Flex>
    </>
  );
};

export default AppLayout;
