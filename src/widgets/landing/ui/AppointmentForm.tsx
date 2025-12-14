import { useForm, SubmitHandler } from 'react-hook-form';
import { Container, Stack, VStack, Heading, Text, Box, Image, HStack, Button, chakra } from '@chakra-ui/react';

import ContactsFields from './ContactsFields';
import AnimalsFields from './AnimalFields';
import DetailisField from './DetailsFields';

import { calendarEmpty } from '@/shared/assets/';
import { AppointmentValues, defaultAppointmentValues } from '@/widgets/landing/model/appointment.data';

function AppointmentForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AppointmentValues>({
    defaultValues: defaultAppointmentValues,
  });

  const onSubmit: SubmitHandler<AppointmentValues> = data => {
    console.log(data);
  };

  return (
    <Container w='100%' maxW={{ base: '100%', md: '100%', lg: '784px' }} mx={{ base: 0, md: 0, lg: 'auto' }} my={50}>
      <Stack>
        <Stack align='center' mb={5}>
          <Heading fontSize='headingMd' fontWeight='heading' mb={2}>
            Записаться <chakra.span color='sweetpet.primary.500'>на приём</chakra.span>
          </Heading>
          <Text fontSize='body' color='infoForunCard' textAlign='center'>
            Заполните форму, и мы подберем удобное время для визита
          </Text>
        </Stack>

        <Box
          borderRadius='xl'
          overflow='hidden'
          boxShadow={{
            base: 'md',
            _dark: '0 0 25px rgba(255,255,255,0.12)',
          }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack minH='75px' bg='sweetpet.primary.600' mb={10}>
              <HStack color='white' pl={5} pt={5} gap={0}>
                <Image h={21} src={calendarEmpty} alt='Иконка календаря' />
                <Text fontSize='headingSm' fontWeight='medium'>
                  Форма записи
                </Text>
              </HStack>
              <Text fontSize='label' fontWeight='regular' color='sweetpet.primary.100' pl={5}>
                Все поля обязательны для заполнения
              </Text>
            </Stack>

            <VStack px={5}>
              <ContactsFields register={register} errors={errors} />

              <AnimalsFields register={register} control={control} />

              <DetailisField register={register} control={control} />
            </VStack>

            <Stack pb={5} px={5}>
              <Button
                type='submit'
                w={{ base: '100%', md: '161px' }}
                h='35px'
                size='md'
                bg='brand'
                _hover={{ bg: 'btnHover' }}
                fontSize='label'
                fontWeight='medium'
                color='white'>
                <HStack gap={2} align='center'>
                  <Image src={calendarEmpty} boxSize='20px' h='14px' />
                  <Text fontSize='minlabel' fontWeight='medium'>
                    Отправить заявку
                  </Text>
                </HStack>
              </Button>

              <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
                Мы перезвоним вам в течение 15 минут для подтверждения записи
              </Text>
            </Stack>
          </form>
        </Box>
      </Stack>
    </Container>
  );
}
export default AppointmentForm;
