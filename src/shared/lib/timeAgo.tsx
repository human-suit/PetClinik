import { pluralize } from './pluralize';

export function timeAgo(count: number, unit: 'час' | 'минута' | 'день') {
  switch (unit) {
    case 'час':
      return `${count} ${pluralize(count, 'час', 'часа', 'часов')} назад`;
    case 'минута':
      return `${count} ${pluralize(count, 'минута', 'минуты', 'минут')} назад`;
    case 'день':
      return `${count} ${pluralize(count, 'день', 'дня', 'дней')} назад`;
  }
}
