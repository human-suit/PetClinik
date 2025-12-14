import React from 'react';
import { Select, createListCollection } from '@chakra-ui/react';
import { generateTimeSlots } from '@shared/lib';

interface TimeSelectProps {
  value?: string[];
  onChange?: (value: string) => void;
}

const TimeSelect = React.forwardRef<HTMLDivElement, TimeSelectProps>(({ value, onChange }, ref) => {
  const timeCollection = React.useMemo(() => {
    const slots = generateTimeSlots();
    return createListCollection({
      items: slots.map(t => ({ value: t, label: t })),
    });
  }, []);

  return (
    <Select.Root
      ref={ref}
      collection={timeCollection}
      size='xs'
      variant='subtle'
      value={value}
      onValueChange={val => {
        const selected = Array.isArray(val.value) ? val.value[0] : val.value;
        onChange?.(selected);
      }}>
      <Select.Trigger>
        <Select.ValueText placeholder='Выберите время' fontSize='minlabel' fontWeight='regular' />
      </Select.Trigger>
      <Select.Content>
        {timeCollection.items.map(slot => (
          <Select.Item key={slot.value} item={slot}>
            {slot.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
});

TimeSelect.displayName = 'TimeSelect';
export default TimeSelect;
