import { useEffect, useRef } from 'react';
import { Box, Flex, Button, Image, Link, Text } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '@shared/ui';
import { bell, exit, exitBlack, sun, tel } from '@shared/assets';

import { navItemsMobile } from '../config/navItem';

interface MobileMenuProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  theme: string;
  setTheme: (theme: string) => void;
  currentRoute: string;
}

export const MobileMenu = ({ open, setOpen, theme, setTheme, currentRoute }: MobileMenuProps) => {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Фокус-трап
  useEffect(() => {
    if (open && drawerRef.current) {
      const focusableEls = drawerRef.current.querySelectorAll<HTMLElement>(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusableEls[0]?.focus();

      const handleTab = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;
        const firstEl = focusableEls[0];
        const lastEl = focusableEls[focusableEls.length - 1];

        if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      };

      document.addEventListener('keydown', handleTab);
      return () => document.removeEventListener('keydown', handleTab);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key='drawer'
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '100%',
            height: '100%',
            background: 'transparent',
            zIndex: 200,
            boxShadow: '-2px 0 8px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
          }}
          ref={drawerRef}
          id='mobile-menu'>
          <Box bg='headerBg' h='100vh' fontFamily='body'>
            <Flex justify='space-between'>
              <Flex justify='flex-start' p={4}>
                <Logo w={96} h={28} themeClass={theme} />
              </Flex>
              <Flex display='flex' justify='flex-end' p={4}>
                <Button
                  display={{ base: 'block', md: 'none' }}
                  bg='transparent'
                  _hover={{ bg: 'brandHover' }}
                  _focus={{ boxShadow: 'outline' }}
                  _active={{ bg: 'brandActive' }}
                  mr={-2}
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                  <Image src={sun} alt='переключить тему' mt={2} w='6' h='6' mb={2} />
                </Button>
                <Button
                  display={{ base: 'block', md: 'none' }}
                  bg='transparent'
                  _hover={{ bg: 'brandHover' }}
                  _focus={{ boxShadow: 'outline' }}
                  _active={{ bg: 'brandActive' }}
                  mr={2}
                  onClick={() => console.log('Уведомления')}>
                  <Image src={bell} alt='уведомления' mt={2} w='6' h='6' mb={2} />
                </Button>
                <Button
                  _focus={{ boxShadow: 'outline' }}
                  _active={{ bg: 'brandActive' }}
                  _hover={{ bg: '#' }}
                  variant='ghost'
                  p={2}
                  border='4px solid #4758EF'
                  borderRadius={6}
                  onClick={() => setOpen(false)}
                  aria-label='Закрыть меню'>
                  <Image src={theme === 'dark' ? exit : exitBlack} alt='Закрыть' mt={2} w='6' h='6' mb={2} />
                </Button>
              </Flex>
            </Flex>

            <Box borderBottom='1px solid' borderColor='gray.300' p={4} w='94%' mx='auto'></Box>

            <Box flex='1' display='flex' flexDirection='column' p={8} gap={4}>
              {navItemsMobile.map(item => (
                <Link
                  _hover={{ textDecoration: 'underline', color: 'brand' }}
                  _focus={{ outline: '0px solid', outlineColor: 'brand' }}
                  _active={{ color: 'brandActive' }}
                  key={item.label}
                  href={item.href}
                  color='headerA'
                  fontWeight={currentRoute === item.href ? 'bold' : 'regular'}
                  fontSize={{ base: 'label' }}
                  aria-current={currentRoute === item.href ? 'page' : undefined}>
                  {item.label}
                </Link>
              ))}
              <Link
                fontFamily='body'
                _hover={{ textDecoration: 'underline', color: 'brand' }}
                _focus={{ outline: '0px solid', outlineColor: 'brand' }}
                _active={{ color: 'brandActive' }}
                href='tel:+79001234567'>
                <Image w='15px' h='auto' display={{ base: 'block', lg: 'none' }} src={tel} alt='телефон' />
                <Text fontWeight='medium' color='headerA' fontSize={{ base: 'label' }}>
                  +7 (495) 123-45-67
                </Text>
              </Link>
            </Box>

            <Box borderBottom='1px solid' borderColor='gray.300' p={4} w='94%' mx='auto'></Box>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
