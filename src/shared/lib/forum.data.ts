export interface ForumTopic {
  id: number;
  title: string;
  pinned: boolean;
  author: string;
  replies: number;
  views: number;
  mainTag: string;
  tags: string[];
  lastReply: number;
  avatarUrl: string;
}

export const forumData: ForumTopic[] = [
  {
    id: 1,
    title: 'Как подготовить кота к первому визиту к ветеренару?',
    pinned: true,
    author: 'Мария К.',
    replies: 12,
    views: 245,
    mainTag: 'Консультации',
    tags: ['коты', 'первый визит', 'стресс'],
    lastReply: 2,
    avatarUrl: '',
  },
  {
    id: 2,
    title: 'Вакцинация щенков: календарь и важные моменты',
    pinned: false,
    author: 'Ветеринар Иванов',
    replies: 8,
    views: 189,
    mainTag: 'Вакцинация',
    tags: ['щенки', 'вакцинация', 'календарь'],
    lastReply: 4,
    avatarUrl: 'https://randomuser.me/api/portraits/men/15.jpg',
  },
  {
    id: 3,
    title: 'Правильное птание для кастриованных котов',
    pinned: false,
    author: 'Анна С.',
    replies: 15,
    views: 312,
    mainTag: 'Питание',
    tags: ['питание', 'кастрация', 'здоровье'],
    lastReply: 6,
    avatarUrl: 'https://randomuser.me/api/portraits/women/59.jpg',
  },
  {
    id: 4,
    title: 'SOS! Собака съела шоколад, что делать?',
    pinned: false,
    author: 'Петр М.',
    replies: 23,
    views: 456,
    mainTag: 'Экстренная помощь',
    tags: ['собаки', 'отравление', 'эксренная помощь'],
    lastReply: 8,
    avatarUrl: 'https://randomuser.me/api/portraits/men/29.jpg',
  },
];
