import { clients, certificate, timer, heart, defaultProfile } from '@/shared/assets';

export const badgesInfo = [
  { id: 1, label: 'Лицензированная клиника' },
  { id: 2, label: 'Современное оборудование' },
  { id: 3, label: 'Индивидуальный подход' },
];

export const badgesStatistics = [
  { id: 1, svg: clients, info: '5000+', label: 'Довольных клиентов' },
  { id: 2, svg: certificate, info: '15+', label: 'Лет опыта' },
  { id: 3, svg: timer, info: '24/7', label: 'Поддержка' },
  { id: 4, svg: heart, info: '98%', label: 'Положительных отзывов' },
];

export const ourCommand = [
  {
    id: 1,
    avatar: defaultProfile,
    name: 'Анна Смирнова',
    post: 'Главный ветеринар',
    experience: '15 лет опыта',
    activity: 'Хирургия, терапия',
  },
  {
    id: 2,
    avatar: defaultProfile,
    name: 'Михаил Петров',
    post: 'Ветеринар-кардиолог',
    experience: '12 лет опыта',
    activity: 'Кардиология, УЗИ',
  },
  {
    id: 3,
    avatar: defaultProfile,
    name: 'Елена Козлова',
    post: 'Ветеринар-офтальмолог',
    experience: '10 лет опыта',
    activity: 'Офтальмология',
  },
];
