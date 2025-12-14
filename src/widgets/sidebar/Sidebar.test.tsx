import { render, screen } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import fetchMock from 'jest-fetch-mock';

import { store } from '../../app/providers/store/store';
import { system } from '../../shared/config/theme';

import Sidebar from './Sidebar';

process.env.VITE_API_URL = 'http://91.241.64.154:8080';

fetchMock.enableMocks();

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <MemoryRouter>
      <NextThemes attribute='class' defaultTheme='system' enableSystem>
        <ChakraProvider value={system}>
          <Provider store={store}>{ui}</Provider>
        </ChakraProvider>
      </NextThemes>
    </MemoryRouter>
  );
};

describe('Sidebar', () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it('отображает всех полей и профиля', () => {
    renderWithProviders(<Sidebar />);
    // Заголовок
    expect(screen.getByText(/SweetPet/i)).toBeInTheDocument();
    // Карточка пользователя
    expect(screen.getByText(/Имя пользователя/i)).toBeInTheDocument();
    expect(screen.getByText(/user@mail.ru/i)).toBeInTheDocument();
    // Аватарка
    const img = screen.getByAltText(/avatar/i);
    expect(img).toBeInTheDocument();
    // Кнопка
    const button = screen.getByLabelText(/Редактировать профиль/i);
    expect(button).toBeInTheDocument();

    // Навигация
    expect(screen.getByText(/Мои питомцы/i)).toBeInTheDocument();
    expect(screen.getByText(/Медицинская история/i)).toBeInTheDocument();
    expect(screen.getByText(/Запись к врачу/i)).toBeInTheDocument();
    //Badge
    expect(screen.getByText(/Новости/i)).toBeInTheDocument();
    expect(screen.getByText(/3/i)).toBeInTheDocument();
    expect(screen.getByText(/Контакты клиники/i)).toBeInTheDocument();

    // Футер
    expect(screen.getByText(/Версия 2.1.0/i)).toBeInTheDocument();
    expect(screen.getByText(/© 2024 SweetPet/i)).toBeInTheDocument();
  });

  it('Проверка навигации', () => {
    // Проверка навигации будет, когда будут pages нормальные))
  });
});
