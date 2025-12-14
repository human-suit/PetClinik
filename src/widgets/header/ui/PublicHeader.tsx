import { useState } from 'react';
import { Box, Flex, HStack, Button, Text, Link, Image } from '@chakra-ui/react';
import { Logo } from '@shared/ui';
import { berger, sun, tel, bergerWhite } from '@shared/assets';
import { useTheme } from 'next-themes';
import { useNavigate } from 'react-router-dom';

import { navItems } from '../config/navItem';

import { MobileMenu } from './MobileMenu';

export default function PublicHeader({ currentRoute }: { currentRoute: string }) {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navigate = useNavigate();

  return (
    <Box
      bg='headerBg'
      borderBottom='1px solid'
      borderColor='headerBorder'
      px={4}
      py={2}
      position='sticky'
      top={0}
      zIndex={100}>
      <Flex justify='space-between' align='center' maxW='1280px' mx='auto' gap={2}>
        <Logo w={96} h={28} themeClass={theme} />

        <HStack
          ml={{ base: 'none', lg: 'auto' }}
          gap={{ base: '5', lg: '6' }}
          display={{ base: 'none', md: 'flex' }}
          fontFamily='body'
          flexShrink={0}>
          {navItems.map(item => (
            <Link
              _hover={{ textDecoration: 'underline', color: 'brand' }}
              _focus={{ outline: '2px solid', outlineColor: 'brand' }}
              _active={{ color: 'brandActive' }}
              key={item.label}
              href={item.href}
              color={currentRoute === item.href ? 'brand' : 'headerA'}
              fontWeight={currentRoute === item.href ? 'bold' : 'regular'}
              fontSize={{ base: 'mobilelabel', sm: 'minlabel', md: 'label', lg: 'body' }}
              aria-current={currentRoute === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}

          <Link
            _hover={{ textDecoration: 'underline', color: 'brand' }}
            _focus={{ outline: '0px solid', outlineColor: 'brand' }}
            _active={{ color: 'brandActive' }}
            href='tel:+79001234567'
            display='flex'
            alignItems='center'
            gap={2}>
            <Text
              display={{ base: 'none', lg: 'block' }}
              fontSize={{ base: 'mobilelabel', sm: 'minlabel', md: 'label', lg: 'body' }}
              fontWeight='medium'
              color='headerA'>
              +7 (495) 123-45-67
            </Text>
            <Image w='15px' h='auto' display={{ base: 'block', lg: 'none' }} src={tel} alt='телефон' />
          </Link>
          <Button
            display={{ base: 'none', lg: 'block' }}
            bg='transparent'
            _hover={{ bg: 'brandHover' }}
            _focus={{ boxShadow: 'outline' }}
            _active={{ bg: 'brandActive' }}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <Image src={sun} alt='переключить тему' mt={2} w='6' h='6' mb={2} />
          </Button>
        </HStack>

        <Flex
          gap={{ base: '2', sm: '4', md: '2' }}
          display={{ base: 'none', md: 'flex' }}
          fontSize='label'
          fontFamily='heading'
          fontWeight='heading'>
          <Button
            _focus={{ boxShadow: 'outline' }}
            _active={{ bg: 'brandActive' }}
            _hover={{ bg: 'accentBtn' }}
            borderColor='neutral'
            borderRadius='md'
            bg='accentBtnHover'
            gap={{ base: '4', md: '2', lg: '4' }}
            onClick={() => navigate('/auth/login')}
            color='brandBg'>
            Вход
          </Button>
          <Button
            bg='brand'
            _focus={{ boxShadow: 'outline' }}
            _active={{ bg: 'brandActive' }}
            _hover={{ bg: 'btnHover' }}
            borderRadius='md'
            variant='outline'
            borderColor='headerBorder'
            onClick={() => console.log('Записаться')}
            gap={{ base: '4', md: '2', lg: '4' }}
            color='brandBg'>
            Записаться
          </Button>
        </Flex>

        <Button
          variant='ghost'
          display={{ base: 'block', md: 'none' }}
          onClick={() => setOpen(true)}
          _focus={{ boxShadow: 'outline' }}
          _active={{ bg: 'brandActive' }}
          _hover={{ bg: '#' }}
          aria-label='Открыть меню'
          aria-controls='mobile-menu'
          aria-expanded={open}>
          <Image src={theme === 'dark' ? bergerWhite : berger} alt='меню' />
        </Button>
      </Flex>

      <MobileMenu
        open={open}
        setOpen={setOpen}
        theme={theme || 'light'}
        setTheme={setTheme}
        currentRoute={currentRoute}
      />
    </Box>
  );
}
