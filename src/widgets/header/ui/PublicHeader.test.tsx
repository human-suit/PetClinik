import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

import PublicHeader from './PublicHeader';

import { system } from '@/shared/config/theme';

// Универсальная обёртка с провайдерами
const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <MemoryRouter>
      <NextThemes attribute='class' defaultTheme='system' enableSystem>
        <ChakraProvider value={system}>{ui}</ChakraProvider>
      </NextThemes>
    </MemoryRouter>
  );
};

describe('PublicHeader Component', () => {
  it('рендерится видимый логотип', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    const logos = screen.getAllByAltText('SweetPet');
    const visibleLogo = logos.find(logo => logo.style.display === 'block');
    expect(visibleLogo).toBeInTheDocument();
  });

  it('рендерятся основные навигационные ссылки (desktop)', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    expect(screen.getByText('Главная')).toBeInTheDocument();
    expect(screen.getByText('Преимущества')).toBeInTheDocument();
    expect(screen.getByText('Услуги')).toBeInTheDocument();
    expect(screen.getByText('Форум')).toBeInTheDocument();
  });

  it('активная ссылка подсвечивается при совпадении маршрута', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    const activeLink = screen.getByText('Главная');
    expect(activeLink).toHaveAttribute('aria-current', 'page');
  });

  it('кнопка переключения темы присутствует и кликабельна', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    const themeButton = screen.getAllByAltText('переключить тему')[0];
    expect(themeButton).toBeInTheDocument();
    fireEvent.click(themeButton);
  });

  it('кнопки "Вход" и "Записаться" присутствуют', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    expect(screen.getByText('Вход')).toBeInTheDocument();
    expect(screen.getByText('Записаться')).toBeInTheDocument();
  });

  it('бургер-меню открывается и закрывается', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);

    const menuButton = screen.getByLabelText('Открыть меню');

    // Изначально меню закрыто
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    // Открываем меню
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    // Проверяем, что пункты меню появились
    expect(screen.getByText('О нас')).toBeInTheDocument();
    expect(screen.getByText('Контакты')).toBeInTheDocument();

    // Закрываем меню
    const closeButton = screen.getByLabelText('Закрыть меню');
    fireEvent.click(closeButton);

    // Проверяем, что меню снова закрыто
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('телефон отображается и содержит правильный href', () => {
    renderWithProviders(<PublicHeader currentRoute='/' />);
    const telLink = screen.getByText('+7 (495) 123-45-67').closest('a');
    expect(telLink).toBeTruthy();
    expect(telLink).toHaveAttribute('href', 'tel:+79001234567');
  });
});
