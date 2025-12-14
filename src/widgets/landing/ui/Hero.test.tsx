import { fireEvent, render, screen } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';
import { system } from '@shared/config/theme';

import Hero from './Hero';

// Обёртка для рендеринга с Chakra и next-themes
const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <NextThemes attribute='class' defaultTheme='system' enableSystem>
      <ChakraProvider value={system}>{ui}</ChakraProvider>
    </NextThemes>
  );
};

describe('Hero Component', () => {
  it('рендерит заголовок и описание', () => {
    renderWithProviders(<Hero />);
    expect(screen.getByText(/Забота о питомце/i)).toBeInTheDocument();
    expect(screen.getByText(/Быстрая и удобная запись/i)).toBeInTheDocument();
  });

  it('кнопка "Записаться онлайн" существует и кликабельна', () => {
    renderWithProviders(<Hero />);
    const btn = screen.getByText(/Записаться онлайн/i);
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
  });

  it('кнопка "Узнать больше" отображается', () => {
    renderWithProviders(<Hero />);
    expect(screen.getByText(/Узнать больше/i)).toBeInTheDocument();
  });

  it('отображаются все статистические блоки', () => {
    renderWithProviders(<Hero />);
    ['4.9', '5000+', '24/7', 'Рейтинг клиентов', 'Довольных клиентов', 'Поддержка'].forEach(text => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  it('картинка Dog Hero рендерится', () => {
    renderWithProviders(<Hero />);
    expect(screen.getByAltText(/Dog Hero/i)).toBeInTheDocument();
  });

  it('картинка не исчезает после клика на "Записаться онлайн"', () => {
    renderWithProviders(<Hero />);
    const btn = screen.getByText(/Записаться онлайн/i);
    fireEvent.click(btn);
    expect(screen.getByAltText(/Dog Hero/i)).toBeInTheDocument();
  });

  it('картинка не исчезает после клика на "Узнать больше"', () => {
    renderWithProviders(<Hero />);
    const btn = screen.getByText(/Узнать больше/i);
    fireEvent.click(btn);
    expect(screen.getByAltText(/Dog Hero/i)).toBeInTheDocument();
  });
});
