import { Container, Heading, Stack, Text, VStack, Image, Badge, Center, Card } from '@chakra-ui/react';

import { badgesInfo, badgesStatistics, ourCommand } from '../model/about-clinic.data';

import { dogAboutClinic } from '@/shared/assets';

const AboutClinic = () => {
  return (
    <Container maxWidth='1056px'>
      <VStack mb={14}>
        {/* Хедер */}
        <Heading fontWeight='heading' fontSize='headingLg'>
          <Text as='span'>О</Text>{' '}
          <Text as='span' color='blue.500'>
            SweetPet
          </Text>
        </Heading>

        <Text textAlign='center' fontWeight='regular' fontSize='body' color='infoForunCard' maxWidth='588px'>
          Мы создали SweetPet, чтобы сделать ветеринарную помощь максимально доступной и удобной для всех владельцев
          домашних животных
        </Text>
      </VStack>

      {/* Наша миссия + собакен */}
      <Stack mb={12} direction={{ base: 'column', md: 'row' }} gap={10}>
        <VStack gap={3} align='start' flex='1'>
          <Text fontWeight='heading' fontSize='headingSm'>
            Наша Миссия
          </Text>

          <Text fontWeight='regular' fontSize='label' color='infoForunCard'>
            Мы верим, что каждый питомец заслуживает качественной медицинской помощи. Наша команда профессиональных
            ветеринаров работает с любовью и заботой, используя современные методы диагностики и лечения.
          </Text>

          <Text fontWeight='regular' fontSize='label' color='infoForunCard'>
            SweetPet объединяет лучших специалистов города и предоставляет удобную онлайн-платформу для записи, что
            экономит ваше время и обеспечивает быстрый доступ к ветеринарной помощи.
          </Text>
          <Stack gap={2} direction='row' wrap='wrap'>
            {badgesInfo.map(badge => (
              <Badge key={badge.id} p={2} fontSize='minlabel'>
                {badge.label}
              </Badge>
            ))}
          </Stack>
        </VStack>
        <Image borderRadius='xl' src={dogAboutClinic} maxW={{ base: '100%', md: '50%' }} />
      </Stack>

      {/* Статистика */}
      <Stack gap={5} wrap='wrap' direction='row' justify='center' mb={11}>
        {badgesStatistics.map(badge => (
          <Badge
            key={badge.id}
            maxWidth={{ base: '230px', md: '230px', lg: '233px' }}
            minWidth={{ base: '230px', md: '150px', lg: '233px' }}
            boxShadow='0px 1px 2px -1px #0000001A, 0px 1px 3px 0px #0000001A'
            display='flex'
            alignItems='center'
            justifyContent='center'>
            <VStack gap={4} align='center' justify='center' pt={5} pb={8}>
              <Image src={badge.svg} />
              <Text fontSize='headingMd' fontWeight='heading' color='blue.500'>
                {badge.info}
              </Text>
              <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
                {badge.label}
              </Text>
            </VStack>
          </Badge>
        ))}
      </Stack>

      {/* Наша команда */}
      <Center mb={9}>
        <Text fontWeight='heading' fontSize='headingSm'>
          <Text as='span'>Наша</Text>{' '}
          <Text as='span' color='orange.500'>
            команда
          </Text>
        </Text>
      </Center>

      {/* Список сотрудников */}
      <Stack gap={6} wrap='nowrap' direction={{ base: 'column', md: 'row' }} justify='center'>
        {ourCommand.map(card => (
          <Card.Root width='100%' variant='outline'>
            <Card.Body alignItems='center'>
              <Image mb={2} w={70} src={card.avatar}></Image>
              <Text fontSize='label' fontWeight='semibold'>
                {card.name}
              </Text>
              <Text fontSize='label' fontWeight='semibold' color='blue.500'>
                {card.post}
              </Text>
              <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
                {card.experience}
              </Text>
              <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
                {card.activity}
              </Text>
            </Card.Body>
          </Card.Root>
        ))}
      </Stack>
    </Container>
  );
};

export default AboutClinic;
