import { Box, Flex, Heading, Text, Button, HStack, Icon } from '@chakra-ui/react';
import { FiStar, FiCalendar, FiPhone } from 'react-icons/fi';

export default function CtaSection() {
  return (
    <Box mt={20} position='sticky' bg='brand' zIndex={10}>
      <Flex
        py={{ base: 10, md: 20 }}
        px={{ base: 6, md: 20 }}
        direction='column'
        align='center'
        justify='center'
        textAlign='center'
        gap={{ base: 6, md: 8 }}>
        <Flex gap={2}>
          <Icon as={FiStar} boxSize={8} fill='#FCC800' color='#FCC800' />
          <Icon as={FiStar} boxSize={8} fill='#FCC800' color='#FCC800' />
          <Icon as={FiStar} boxSize={8} fill='#FCC800' color='#FCC800' />
          <Icon as={FiStar} boxSize={8} fill='#FCC800' color='#FCC800' />
          <Icon as={FiStar} boxSize={8} fill='#FCC800' color='#FCC800' />
        </Flex>
        <Heading
          color='#FFFFFF'
          fontFamily='heading'
          fontWeight='heading'
          fontSize={{ base: 'headingMd', md: '4xl', lg: '5xl' }}
          lineHeight='1.1'>
          Готовы записаться к ветеринару?
        </Heading>

        <Text
          fontFamily={'body'}
          fontWeight={600}
          color='#DBEAFE'
          fontSize={{ base: 'label', md: 'body' }}
          maxW={{ base: '90%', md: '55%' }}>
          Не откладывайте заботу о здоровье вашего питомца. Запишитесь прямо сейчас и получите профессиональную помощь
          от лучших ветеринаров города.
        </Text>

        <Flex
          fontFamily={'body'}
          gap={{ base: 3, sm: 4 }}
          flexWrap={{ base: 'wrap', md: 'nowrap' }}
          justify='center'
          w='100%'>
          <Button
            borderRadius='md'
            bg='gray.50'
            borderColor='headerBorder'
            color='brand'
            fontWeight={600}
            px={8}
            py={6}
            fontSize='md'
            onClick={() => console.log('Записаться онлайн')}
            _hover={{
              bg: 'rgba(248, 249, 250, 0.8)',
            }}>
            <Icon as={FiCalendar} boxSize={6} color='brand' />
            Записаться онлайн
          </Button>

          <Button
            bg={{
              base: 'gray.50',
              _dark: 'rgba(38, 38, 38, 0.3)',
            }}
            borderRadius='md'
            variant='outline'
            borderColor='headerBorder'
            color={{
              base: 'brand',
              _dark: 'white',
            }}
            fontWeight={600}
            px={8}
            py={6}
            fontSize='md'
            onClick={() => console.log('Позвонить сейчас')}
            _hover={{
              bg: {
                base: 'gray.100',
                _dark: '#26262680',
              },
            }}
            border={{ base: 0, _dark: '2px solid #262626' }}>
            <Icon as={FiPhone} boxSize={6} color={{ base: 'brand', _dark: 'white' }} />
            Позвонить сейчас
          </Button>
        </Flex>

        <HStack
          fontFamily={'body'}
          fontWeight={500}
          gap={4}
          color='#DBEAFE'
          fontSize={{ base: '14px' }}
          flexWrap='wrap'
          justify='center'
          mt={6}>
          <Text as='span'> 🕐 Работаем 24/7</Text>
          <Text as='span'>• 📞 Быстрый ответ</Text>
          <Text as='span'>• ⭐ Рейтинг 4.9/5</Text>
        </HStack>

        <Text fontFamily={'body'} fontSize='12.3px' color='#DBEAFE' mt={-5}>
          Звоните:{' '}
          <Text fontFamily={'body'} as='span' fontWeight='600' color='#DBEAFE'>
            +7 (495) 123-45-67
          </Text>
        </Text>
      </Flex>
    </Box>
  );
}
