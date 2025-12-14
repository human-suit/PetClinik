import { forwardRef } from 'react';
import type { ComponentProps } from 'react';
import { Input, Field, Select } from '@chakra-ui/react';

export const FieldInput = forwardRef<HTMLInputElement, ComponentProps<typeof Input>>((props, ref) => (
  <Input
    ref={ref}
    variant='subtle'
    size='xs'
    fontSize='minlabel'
    fontWeight='regular'
    _placeholder={{ color: 'gray.500' }}
    {...props}
  />
));

export const FieldLabel = (props: ComponentProps<typeof Field.Label>) => (
  <Field.Label fontSize='minlabel' fontWeight='semibold' color='gray.1100' gap={3} pl={1} {...props} />
);

export const SelectLabel = (props: ComponentProps<typeof Select.Label>) => (
  <Select.Label fontSize='minlabel' fontWeight='semibold' color='gray.1100' gap={3} pl={1} {...props} />
);
