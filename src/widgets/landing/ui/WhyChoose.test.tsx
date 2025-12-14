import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider as NextThemes } from 'next-themes';
import '@testing-library/jest-dom';

import { whyChooseData } from '../model/why-choose.data';

import { WhyChoose } from './WhyChoose';

import { system } from '@/shared/config/theme';

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <NextThemes attribute='class' defaultTheme='system' enableSystem>
      <ChakraProvider value={system}>{ui}</ChakraProvider>
    </NextThemes>
  );
};

describe('WhyChoose Component', () => {
  it('рендерится заголовок секции', () => {
    renderWithProviders(<WhyChoose />);
    const heading = screen.getByText(/Почему выбирают/i);
    expect(heading).toBeInTheDocument();

    const sweetPetSpan = screen.getByText('SweetPet?');
    expect(sweetPetSpan).toBeInTheDocument();
  });

  it('заголовок SweetPet кликабелен для смены темы', () => {
    renderWithProviders(<WhyChoose />);
    const sweetPetSpan = screen.getByText('SweetPet?');
    fireEvent.click(sweetPetSpan);
  });

  it('рендерятся все карточки из данных', () => {
    renderWithProviders(<WhyChoose />);
    whyChooseData.forEach(item => {
      const cardTitle = screen.getByText(item.title);
      const cardDesc = screen.getByText(item.desc);
      expect(cardTitle).toBeInTheDocument();
      expect(cardDesc).toBeInTheDocument();
    });
  });

  it('рендерится бейдж с текстом и звездой', () => {
    renderWithProviders(<WhyChoose />);

    const badgeText = screen.getByText(/Более 5000 довольных клиентов доверяют нам/i);
    expect(badgeText).toBeInTheDocument();

    const svg = badgeText.previousSibling || badgeText.parentElement?.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
