import { Stack, Fieldset, Field, Icon, Text } from '@chakra-ui/react';
import { FiUser, FiPhone, FiMail } from 'react-icons/fi';
import { UseFormRegister, FieldErrors } from 'react-hook-form';

import { AppointmentValues } from '../model/appointment.data';

import { FieldInput, FieldLabel } from '@/shared/ui';

interface ContactsFieldsProps {
  register: UseFormRegister<AppointmentValues>;
  errors: FieldErrors<AppointmentValues>;
}

const requiredMessage = 'Это поле обязательно';

const ContactsFields = ({ register, errors }: ContactsFieldsProps) => (
  <Fieldset.Root
    pb={5}
    borderBottom='2px solid'
    borderColor={{
      base: 'gray.200',
      _dark: 'gray.700',
    }}>
    <Fieldset.Content>
      <Stack direction={{ base: 'column', md: 'row' }}>
        <Field.Root>
          <FieldLabel>
            <Icon as={FiUser} boxSize='14px' />
            Ваше имя
          </FieldLabel>
          <FieldInput
            {...register('clientName', { required: requiredMessage })}
            placeholder='Введите ваше имя'
            autoComplete='username'
          />
        </Field.Root>
        <Field.Root position='relative' pb='15px'>
          <FieldLabel>
            <Icon as={FiPhone} color='currentColor' boxSize='14px' />
            Телефон
          </FieldLabel>
          <FieldInput
            {...register('tel', {
              required: '',
              pattern: {
                value: /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
                message: 'Введите корректный номер телефона',
              },
            })}
            placeholder='+7 (___) ___-__-__'
          />
          {errors.tel && (
            <Text
              color='red.500'
              fontSize='mobilelabel'
              style={{
                position: 'absolute',
                left: 2,
                bottom: -7,
                display: 'flex',
                alignItems: 'center',
                height: 15,
              }}>
              {errors.tel.message}
            </Text>
          )}
        </Field.Root>
      </Stack>
      <Field.Root position='relative' pb='15px'>
        <FieldLabel>
          <Icon as={FiMail} color='currentColor' boxSize='14px' />
          Email
        </FieldLabel>
        <FieldInput
          {...register('email', {
            required: '',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Введите корректный email',
            },
          })}
          placeholder='your@email.com'
        />
        {errors.email && (
          <Text
            color='red.500'
            fontSize='mobilelabel'
            style={{
              position: 'absolute',
              left: 2,
              bottom: -7,
              display: 'flex',
              alignItems: 'center',
              height: 15,
            }}>
            {errors.email.message}
          </Text>
        )}
      </Field.Root>
    </Fieldset.Content>
  </Fieldset.Root>
);

export default ContactsFields;
