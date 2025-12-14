import { NavLink } from 'react-router-dom';
import { ReactNode } from 'react';
import { Flex } from '@chakra-ui/react';

import { setActive } from '@/widgets/sidebar/Sidebar';

interface CustomNavLinkProps {
  to: string | object;
  children: ReactNode;
  className?: string | ((props: { isActive: boolean }) => string);
}

const CustomNavLink = ({ to, children }: CustomNavLinkProps) => {
  return (
    <NavLink to={to} className={setActive}>
      {({ isActive }) => (
        <Flex
          borderRadius='md'
          bg={isActive ? 'headerBorder' : 'transparent'}
          transition='background 0.2s, color 0.2s'
          cursor='pointer'>
          {children}
        </Flex>
      )}
    </NavLink>
  );
};

export default CustomNavLink;
