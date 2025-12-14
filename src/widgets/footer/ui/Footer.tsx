import { Box, Container, Flex, Heading, Text, VStack, Link, Icon } from '@chakra-ui/react';
import { Logo } from '@shared/ui';
import { FiHeart, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

import footerData from '../config/footer.data';

interface FooterProps {
  theme?: string;
}

const PublicFooter = ({ theme }: FooterProps) => {
  return (
    <Box bg={{ base: '#101828', _dark: '#030712' }} color='neutral' py={{ base: 10, md: 16 }}>
      <Container maxW='7xl'>
        <VStack w='100%' gap={{ base: 10, md: 16 }} align='stretch'>
          <Flex
            direction={{ base: 'column', md: 'column', lg: 'row' }}
            gap={{ base: 10, md: 10, lg: 20 }}
            justify={{ base: 'center', lg: 'space-between' }}
            flexWrap={{ base: 'nowrap', md: 'wrap', lg: 'nowrap' }}>
            <Flex
              direction={{ base: 'column', md: 'row', lg: 'row' }}
              justify='space-between'
              w='100%'
              gap={{ base: 10, md: 20 }}>
              <VStack w={{ base: '100%', md: 320, lg: 280 }} align='flex-start' gap={5}>
                <Logo w={120} h={28} themeClass={theme} />
                <Flex direction='column' gap={4}>
                  <Text color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
                    Ваш надёжный партнёр в заботе о здоровье и благополучии ваших любимых питомцев.
                  </Text>
                  <Flex gap={2}>
                    <Icon mt={1} as={FiHeart} boxSize={4} color='#F58E2E' />
                    <Text color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>С любовью к животным с 2010 года</Text>
                  </Flex>
                </Flex>
              </VStack>

              <VStack w={{ base: '100%', md: '50%', lg: 'auto' }} align='flex-start' gap={3}>
                <Heading fontSize='lg' fontFamily='heading' color={{ base: '#FFFFFF', _dark: '#99A1AF' }}>
                  Контакты
                </Heading>
                <Flex align='center'>
                  <Icon as={FiPhone} boxSize={4} mr={2} color='#F58E2E' />
                  <Text color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>{footerData.contacts.phone}</Text>
                </Flex>
                <Flex align='center'>
                  <Icon as={FiMail} boxSize={4} mr={2} color='#F58E2E' />
                  <Text color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>{footerData.contacts.email}</Text>
                </Flex>
                <Flex align='center'>
                  <Icon as={FiMapPin} boxSize={4} mr={2} color='#F58E2E' />
                  <Text color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>{footerData.contacts.address}</Text>
                </Flex>
              </VStack>
            </Flex>

            <Flex
              direction={{ base: 'column', md: 'row', lg: 'row' }}
              justify={{ base: 'flex-start', md: 'space-between', lg: 'flex-start' }}
              w='100%'
              gap={{ base: 10, md: 10, lg: 20 }}>
              <VStack w={{ base: '100%', md: '50%', lg: 'auto' }} align='flex-start' gap={3}>
                <Heading fontSize='lg' fontFamily='heading' color={{ base: '#FFFFFF', _dark: '#99A1AF' }}>
                  Режим работы
                </Heading>
                <Box position={'relative'} color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
                  <Icon mt={4} position={'absolute'} as={FiPhone} boxSize={4} color='#F58E2E' />
                  <Text ml={6}>Пн-Пт: 8:00 - 20:00</Text>
                  <Text ml={6}>Сб: 9:00 - 18:00</Text>
                </Box>
                <Flex align='center' gap={2}>
                  <Text fontSize={14} color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
                    Экстренная помощь - круглосуточно
                  </Text>
                </Flex>
              </VStack>

              <VStack w={{ base: '100%', md: '50%', lg: 'auto' }} align='flex-start' gap={3}>
                <Heading fontSize='lg' fontFamily='heading' color={{ base: '#FFFFFF', _dark: '#99A1AF' }}>
                  Услуги
                </Heading>
                {footerData.services.map(service => (
                  <Link
                    _hover={{ color: 'white' }}
                    key={service}
                    color={{ base: '#D1D5DC', _dark: '#99A1AF' }}
                    fontSize={14}
                    mt={-1}>
                    {service}
                  </Link>
                ))}
              </VStack>
            </Flex>
          </Flex>
        </VStack>

        <Flex
          mt={16}
          pt={4}
          borderTop='1.8px solid'
          borderColor={{ base: '#1E2939', _dark: '#364153' }}
          direction={{ base: 'column', md: 'row' }}
          justify={{ base: 'center', md: 'space-between' }}
          align='center'
          gap={2}>
          <Text fontSize='sm' color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
            © 2024 SweetPet. Все права защищены.
          </Text>
          <Flex gap={4}>
            <Link fontSize='sm' color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
              Политика конфиденциальности
            </Link>
            <Link fontSize='sm' color={{ base: '#D1D5DC', _dark: '#99A1AF' }}>
              Условия использования
            </Link>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
};

export default PublicFooter;
