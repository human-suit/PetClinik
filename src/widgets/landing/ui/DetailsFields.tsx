import { Controller, Control } from 'react-hook-form';
import { Stack, Fieldset, Field, Icon, Select, Textarea, createListCollection } from '@chakra-ui/react';
import { FiClock } from 'react-icons/fi';
import { UseFormRegister } from 'react-hook-form';

import { serviceOptions, AppointmentValues } from '../model/appointment.data';

import { FieldInput, FieldLabel, SelectLabel, TimeSelect } from '@/shared/ui/';

interface ContactsFieldsProps {
  register: UseFormRegister<AppointmentValues>;
  control: Control<AppointmentValues>;
}

const serviceCollection = createListCollection({
  items: serviceOptions,
});

const requiredMessage = 'Это поле обязательно';

const DetailisField = ({ register, control }: ContactsFieldsProps) => (
  <Fieldset.Root>
    <Fieldset.Root my={4}>
      <Fieldset.Legend fontSize='body' fontWeight='semibold'>
        Детали записи
      </Fieldset.Legend>
      <Fieldset.Content>
        <Stack direction={{ base: 'column', md: 'row' }}>
          <Controller
            name='service'
            control={control}
            defaultValue=''
            rules={{ required: 'Выберите услугу' }}
            render={({ field }) => (
              <Select.Root
                collection={serviceCollection}
                size='xs'
                variant='subtle'
                value={field.value ? [field.value] : []}
                onValueChange={val => field.onChange(Array.isArray(val.value) ? val.value[0] : val.value)}>
                <SelectLabel>Услуга</SelectLabel>
                <Select.Trigger>
                  <Select.ValueText placeholder='Выберите услугу' fontSize='minlabel' fontWeight='regular' />
                </Select.Trigger>
                <Select.Content>
                  {serviceCollection.items.map(service => (
                    <Select.Item key={service.value} item={service}>
                      {service.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            )}
          />

          <Field.Root>
            <FieldLabel>Дата</FieldLabel>
            <FieldInput type='date' {...register('date', { required: requiredMessage })} />
          </Field.Root>

          <Field.Root>
            <FieldLabel display='inline-flex' gap={2} alignItems='center'>
              <Icon as={FiClock} boxSize='14px' />
              Время
            </FieldLabel>
            <Controller
              name='time'
              control={control}
              defaultValue=''
              rules={{ required: 'Выберите время' }}
              render={({ field }) => (
                <TimeSelect value={field.value ? [field.value] : []} onChange={val => field.onChange(val)} />
              )}
            />
          </Field.Root>
        </Stack>
      </Fieldset.Content>
    </Fieldset.Root>

    <Field.Root mb={10}>
      <FieldLabel>Дополнительная информация</FieldLabel>
      <Textarea
        {...register('commit')}
        variant='subtle'
        placeholder='Опишите симптомы или особенности питомца...'
        fontSize='label'
        fontWeight='regular'
        _placeholder={{ color: 'gray.500' }}
      />
    </Field.Root>
  </Fieldset.Root>
);

export default DetailisField;
