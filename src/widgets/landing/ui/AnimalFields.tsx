import { Controller, Control } from 'react-hook-form';
import { Stack, Fieldset, Field, Icon, Select, createListCollection } from '@chakra-ui/react';
import { FiHeart } from 'react-icons/fi';
import { UseFormRegister } from 'react-hook-form';

import { animalOptions, AppointmentValues } from '../model/appointment.data';

import { FieldInput, FieldLabel, SelectLabel } from '@/shared/ui/';

interface ContactsFieldsProps {
  register: UseFormRegister<AppointmentValues>;
  control: Control<AppointmentValues>;
}

const animalCollection = createListCollection({
  items: animalOptions,
});

const requiredMessage = 'Это поле обязательно';

const AnimalsFields = ({ register, control }: ContactsFieldsProps) => (
  <Fieldset.Root
    mt={4}
    pb={5}
    borderBottom='2px solid'
    borderColor={{
      base: 'gray.200',
      _dark: 'gray.700',
    }}>
    <Fieldset.Legend fontSize='body' fontWeight='semibold' display='inline-flex' gap={2}>
      <Icon as={FiHeart} color='warning.500' boxSize='17px' />
      Информация о питомце
    </Fieldset.Legend>
    <Fieldset.Content>
      <Stack direction={{ base: 'column', md: 'row' }}>
        <Field.Root>
          <FieldLabel>Кличка питомца</FieldLabel>
          <FieldInput {...register('animalName', { required: requiredMessage })} placeholder='Введите кличку' />
        </Field.Root>

        <Controller
          name='animalType'
          control={control}
          defaultValue=''
          rules={{ required: 'Выберите вид животного' }}
          render={({ field }) => (
            <Select.Root
              {...field}
              collection={animalCollection}
              size='xs'
              variant='subtle'
              value={field.value ? [field.value] : []}
              onValueChange={val => field.onChange(Array.isArray(val.value) ? val.value[0] : val.value)}>
              <SelectLabel>Вид животного</SelectLabel>
              <Select.Trigger>
                <Select.ValueText placeholder='Выберите животное' fontSize='minlabel' fontWeight='regular' />
              </Select.Trigger>
              <Select.Content>
                {animalCollection.items.map(animal => (
                  <Select.Item key={animal.value} item={animal}>
                    {animal.label}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          )}
        />
      </Stack>
    </Fieldset.Content>
  </Fieldset.Root>
);

export default AnimalsFields;
