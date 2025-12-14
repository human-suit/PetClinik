import { Box, Container, Grid, Stack, Heading, Text, Icon, HStack } from '@chakra-ui/react';
import { FiStar } from 'react-icons/fi';

import { whyChooseData } from '../model/why-choose.data';

export const WhyChoose = () => {
  return (
    <Box py={{ base: 10, md: 20 }}>
      <Container maxW='7xl'>
        <Stack textAlign='center' gap={3} mb={10}>
          <Heading
            fontFamily={'heading'}
            fontSize={{ base: 'headingMd', md: 'headingLg' }}
            fontWeight='heading'
            lineHeight='short'>
            Почему выбирают{' '}
            <Text as='span' color='brand'>
              SweetPet?
            </Text>
          </Heading>
          <Text fontFamily={'body'} color='tagsForumCard' fontSize='body' lineHeight='base'>
            Мы предоставляем качественную ветеринарную помощь с удобством современных технологий
          </Text>
        </Stack>

        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
          {whyChooseData.map(item => (
            <Box
              key={item.title}
              borderWidth='1px'
              borderRadius='xl'
              bg='tagBg'
              boxShadow='sm'
              _hover={{ boxShadow: 'md', transform: 'translateY(-2px)', transition: 'all 0.2s ease' }}
              p={5}>
              <Stack gap={3} align='flex-start'>
                <Box p={3} borderRadius='xl' bg={'brand'} color='brand.600' display='inline-flex'>
                  <Icon boxSize={6} color='brandBg' as={item.icon} />
                </Box>

                <Text
                  pt={4}
                  fontFamily={'heading'}
                  fontWeight='semibold'
                  fontSize={{ base: 'minlabel', sm: 'label', md: 'body', lg: 'headingSm' }}
                  lineHeight='short'>
                  {item.title}
                </Text>

                <Text
                  mt={-2}
                  fontFamily={'body'}
                  color='#A1A1A1'
                  fontSize={{ base: 'mobilelabel', sm: 'minlabel', md: 'label', lg: 'body' }}
                  lineHeight='base'>
                  {item.desc}
                </Text>
              </Stack>
            </Box>
          ))}
        </Grid>

        <Stack align='center' mt={12}>
          <Box
            as='span'
            display='inline-flex'
            alignItems='center'
            borderRadius='full'
            px={4}
            py={2}
            bg='brand.100'
            color='brand.600'
            fontWeight='medium'>
            <HStack
              gap={2}
              color='#364153'
              px={6}
              py={3}
              borderRadius={20}
              _dark={{
                border: '1px solid',
                bg: 'linear-gradient(135deg, #1624564D 0%, #1E1A4D4D 100%)',
                color: '#FFFFFF',
                borderColor: '#262626',
              }}
              bg='linear-gradient(135deg, #EFF6FF 0%, #EEF2FF 100%)'>
              <Icon as={FiStar} boxSize={4} color='#F58E2E' />
              <Text
                fontFamily={'body'}
                fontSize={{ base: 'mobilelabel', sm: 'minlabel', md: 'label', lg: 'body' }}
                lineHeight='base'>
                Более 5000 довольных клиентов доверяют нам
              </Text>
              <Icon as={FiStar} boxSize={4} color='#F58E2E' />
            </HStack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};
