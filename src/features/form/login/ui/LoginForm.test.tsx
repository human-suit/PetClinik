import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import fetchMock from 'jest-fetch-mock';

import LoginForm from './LoginForm';

import { store } from '@/app/providers/store/store';
import { system } from '@/shared/config/theme';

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

describe('LoginForm', () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it('отображает все поля и кнопку', () => {
    renderWithProviders(<LoginForm />);
    // Заголовки и текст
    expect(screen.getByText(/Добро пожаловать!/i)).toBeInTheDocument();
    expect(screen.getByText(/Войдите в свой аккаунт SweetPet/i)).toBeInTheDocument();
    // Поля
    expect(screen.getByPlaceholderText(/Введите ваш логин/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Введите ваш пароль/i)).toBeInTheDocument();
    // Кнопки
    expect(screen.getByRole('button', { name: /Войти в систему/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Создать новый аккаунт/i })).toBeInTheDocument();
    // Ссылки
    expect(screen.getByText(/Забыли пароль\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Еще нет аккаунта\?/i)).toBeInTheDocument();
    // Чекбокс
    expect(screen.getByText(/Запомнить меня/i)).toBeInTheDocument();
  });

  it('кнопка "Войти" заблокирована при пустых полях', () => {
    renderWithProviders(<LoginForm />);
    const btn = screen.getByRole('button', { name: /Войти/i });
    expect(btn).toBeDisabled();
  });

  it('валидные данные разблокируют кнопку', async () => {
    renderWithProviders(<LoginForm />);

    const loginInput = screen.getByPlaceholderText('Введите ваш логин');
    const passwordInput = screen.getByPlaceholderText('Введите ваш пароль');
    const btn = screen.getByRole('button', { name: /Войти/i });

    await act(async () => {
      fireEvent.change(loginInput, { target: { value: 'user' } });
      fireEvent.change(passwordInput, { target: { value: 'pass123' } });
    });

    expect(btn).not.toBeDisabled();
  });

  it('невалидные данные оставляют кнопку заблокированной', async () => {
    renderWithProviders(<LoginForm />);

    const loginInput = screen.getByPlaceholderText('Введите ваш логин');
    const passwordInput = screen.getByPlaceholderText('Введите ваш пароль');
    const btn = screen.getByRole('button', { name: /Войти/i });

    await act(async () => {
      fireEvent.change(loginInput, { target: { value: '' } });
      fireEvent.change(passwordInput, { target: { value: '' } });
    });

    expect(btn).toBeDisabled();
  });

  it('показывает ошибку при коротком пароле', async () => {
    renderWithProviders(<LoginForm />);

    const passwordInput = screen.getByPlaceholderText(/Введите ваш пароль/i);

    await act(async () => {
      fireEvent.change(passwordInput, { target: { value: '123' } });
      fireEvent.blur(passwordInput);
    });

    const error = await screen.findByText(/Пароль должен содержать минимум 4 символа/i, {
      selector: 'span[data-part="error-text"]',
    });

    expect(error).toBeInTheDocument();
  });
});
