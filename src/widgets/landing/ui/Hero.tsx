import { Box, Grid, Heading, Text, Button, Image, Flex, Container } from '@chakra-ui/react';
import { calendar, calendarIcon, dogHero, people, stars, time } from '@shared/assets/index';

export default function Hero() {
  return (
    <Container position='sticky' px={10} py={20}>
      <Grid templateColumns={{ base: '1fr', md: '1.2fr 1fr' }} gap={{ base: 6, md: 8 }} alignItems='start'>
        <Flex direction='column' justify='flex-start' align='flex-start'>
          <Heading
            color='neutral'
            fontFamily='heading'
            fontWeight='heading'
            fontSize={{ base: 'headingMd', md: '4xl', lg: '5xl', xl: '6xl' }}
            mb={{ base: 3, md: 4 }}
            lineHeight='1.1'>
            Забота о питомце - <Box as='br' display={{ base: 'none', md: 'block' }} />
            <Text as='span' color='brand'>
              онлайн <Box as='br' display={{ base: 'block', md: 'none' }} /> запись{' '}
              <Text as='span' color='accent'>
                к
              </Text>{' '}
            </Text>
            <Box as='br' display={{ base: 'none', md: 'block' }} />
            <Text as='span' color='accent'>
              ветеринару
            </Text>
          </Heading>

          <Text
            fontFamily='body'
            color='neutralP'
            fontSize={{ base: 'body', xl: 'headingSm' }}
            mb={{ base: 4, md: 6 }}
            textAlign='left'>
            Быстрая и удобная запись к лучшим ветеринарам города.
            <Box as='br' display={{ base: 'block', md: 'none', xl: 'block' }} /> Профессиональная помощь вашему любимцу
            в несколько кликов.
          </Text>

          <Flex
            gap={{ base: '2', sm: '4' }}
            flexWrap={{ base: 'nowrap', sm: 'wrap', md: 'nowrap' }}
            w={{ base: 'auto', sm: '100%', md: 'auto' }}
            display={{ base: 'flex' }}>
            <Button
              borderRadius='md'
              bg='brand'
              w={{ base: '55%', sm: '100%', md: 'auto' }}
              color='brandBg'
              onClick={() => console.log('Записаться онлайн')}
              _hover={{ bg: 'btnHover' }}
              alignItems='center'>
              <Image
                src={calendarIcon}
                alt='calendar'
                color='brand'
                fill='blue'
                mt={2}
                w={{ base: '6' }}
                h={{ base: '6' }}
                mb={2}
              />
              <Text>Записаться онлайн</Text>
            </Button>

            <Button
              bg='neutralBg'
              borderRadius='md'
              variant='outline'
              w={{ base: '40%', sm: '100%', md: 'auto' }}
              borderColor='headerBorder'
              color='neutral'
              onClick={() => console.log('Узнать больше')}
              _hover={{ bg: 'accentBtnHover', color: 'neutralBg' }}>
              Узнать больше
            </Button>
          </Flex>
          <Flex
            fontFamily='body'
            direction={{ base: 'row' }}
            justify='space-between'
            align='center'
            w={{ base: '100%', md: '90%' }}
            gap={{ base: 4, md: 6 }}
            py={8}
            px={{ base: 4, md: 0 }}>
            <Flex direction='column' align='center'>
              <Flex gap={4} w={109}>
                <Image
                  src={stars}
                  alt='star'
                  w={{ base: '6', sm: '8', xl: '12' }}
                  h={{ base: '6', sm: '8', xl: '12' }}
                  mb={2}
                />
                <Text
                  fontSize={{ base: 'headingSm', md: 'headingMd', lg: 'headingLg' }}
                  fontWeight='bold'
                  color='neutral'>
                  4.9
                </Text>
              </Flex>
              <Text h={10} fontSize={{ base: 'mobilelabel', sm: 'minlabel', lg: '18px' }} color='neutralP'>
                Рейтинг клиентов
              </Text>
            </Flex>

            <Flex direction='column' align='center'>
              <Flex gap={4} w={109}>
                <Image
                  src={people}
                  alt='Клиенты'
                  w={{ base: '6', sm: '8', xl: '12' }}
                  h={{ base: '6', sm: '8', xl: '12' }}
                  mb={2}
                />
                <Text
                  fontSize={{ base: 'headingSm', md: 'headingMd', lg: 'headingLg' }}
                  fontWeight='bold'
                  color='neutral'>
                  5000+
                </Text>
              </Flex>

              <Text h={10} fontSize={{ base: 'mobilelabel', sm: 'minlabel', lg: '18px' }} color='neutralP'>
                Довольных клиентов
              </Text>
            </Flex>

            <Flex direction='column' align='center'>
              <Flex gap={4} w={109}>
                <Image
                  src={time}
                  alt='Время работы'
                  w={{ base: '6', sm: '8', xl: '12' }}
                  h={{ base: '6', sm: '8', xl: '12' }}
                  mb={2}
                />
                <Text
                  fontSize={{ base: 'headingSm', md: 'headingMd', lg: 'headingLg' }}
                  fontWeight='bold'
                  color='neutral'>
                  24/7
                </Text>
              </Flex>
              <Text h={10} fontSize={{ base: 'mobilelabel', sm: 'minlabel', lg: '18px' }} color='neutralP'>
                Поддержка
              </Text>
            </Flex>
          </Flex>
        </Flex>

        <Flex position='relative' fontFamily='body' justify='center' align='center'>
          <Image
            boxShadow='lg'
            src={dogHero}
            alt='Dog Hero'
            borderRadius='xl'
            mr={{ base: '6', sm: '0' }}
            w={{ base: '96%' }}
            objectFit='cover'
          />
          <Flex
            borderColor='headerBorder'
            padding={{ base: '2', md: '4' }}
            gap={4}
            boxShadow='lg'
            display={{ base: 'none', md: 'flex' }}
            left={0}
            bottom={0}
            mb={{ base: '-5', sm: '-10' }}
            ml={{ base: '-2', sm: '-5' }}
            w={{ base: '300' }}
            bg='headerBg'
            borderRadius='xl'
            direction='row'
            align='left'
            position={'absolute'}>
            <Image
              src={calendar}
              alt='calendar'
              borderRadius='xl'
              mt={{ base: '0', sm: '2' }}
              w={{ base: '10', md: '12', xl: '12' }}
              h={{ base: '10', md: '12', xl: '12' }}
              objectFit='cover'
            />
            <Flex
              mt={{ base: '0', md: '2' }}
              direction='column'
              color={'neitral'}
              fontSize={{ base: 'minlabel', sm: '16px', lg: '18px' }}>
              <Text fontWeight='bold'>Онлайн запись</Text>
              <Text color={'neutralP'}>За 2 минуты</Text>
            </Flex>
          </Flex>
        </Flex>
      </Grid>
    </Container>
  );
}
