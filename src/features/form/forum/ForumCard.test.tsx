import React from 'react';
import { render, screen } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ForumTopic } from '@shared/lib/forum.data';

import ForumCard from './ForumCard';

import { system } from '@/shared/config/theme';

jest.mock('@/shared/lib/timeAgo', () => ({
  timeAgo: jest.fn(() => '2 часа назад'),
}));
jest.mock('@/shared/lib/pluralize', () => ({
  pluralize: (count: number, one: string, _few: string, _many: string) => `${count} ${one}`,
}));

const renderWithChakra = (ui: React.ReactElement) => render(<ChakraProvider value={system}>{ui}</ChakraProvider>);

const topicMock: ForumTopic = {
  id: 1,
  title: 'Тема форума',
  author: 'Иван Иванов',
  avatarUrl: 'https://avatar.url',
  pinned: true,
  mainTag: 'Консультация',
  replies: 5,
  views: 100,
  lastReply: Date.now(),
  tags: ['кот', 'здоровье'],
};

describe('ForumCard', () => {
  it('рендерится без ошибок', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    expect(screen.getByText(topicMock.title)).toBeInTheDocument();
  });

  it('показывает закрепленный тег если topic.pinned = true', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    expect(screen.getByText(/Закреплено/i)).toBeInTheDocument();
  });

  it('отображает аватар, если задан avatarUrl', () => {
    renderWithChakra(<ForumCard topic={{ ...topicMock, avatarUrl: 'https://avatar.url' }} />);

    const avatar = screen.getByAltText(/Иван Иванов/i);
    expect(avatar).toBeInTheDocument();
  });

  it('не рендерит аватар, если avatarUrl пустой', () => {
    renderWithChakra(<ForumCard topic={{ ...topicMock, avatarUrl: '' }} />);

    const avatar = screen.queryByAltText(/Иван Иванов/i);
    expect(avatar).toBeNull();
  });

  it('отображает автора', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    expect(screen.getByText(topicMock.author)).toBeInTheDocument();
  });

  it('отображает количество комментариев и просмотров', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    expect(screen.getByText(/5 комментарий/i)).toBeInTheDocument();
    expect(screen.getByText(/100 просмотр/i)).toBeInTheDocument();
  });

  it('отображает все теги', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    topicMock.tags.forEach(tag => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  it('отображает время последнего ответа через timeAgo', () => {
    renderWithChakra(<ForumCard topic={topicMock} />);
    expect(screen.getByText(/2 часа назад/i)).toBeInTheDocument();
  });
});
