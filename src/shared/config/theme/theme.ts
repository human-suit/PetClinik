import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  cssVarsRoot: 'html',
  theme: {
    breakpoints: { xs: '375px', sm: '480px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },

    tokens: {
      colors: {
        sweetpet: {
          primary: {
            50: { value: '#f0f2ff' },
            100: { value: '#e1e5ff' },
            200: { value: '#c3cbff' },
            300: { value: '#a5b1ff' },
            400: { value: '#8797ff' },
            500: { value: '#4758EF' },
            600: { value: '#2639E6' },
            700: { value: '#1f2db8' },
            800: { value: '#18228a' },
            900: { value: '#12165c' },
            950: { value: '#0c0f3d' },
          },
          accent: {
            50: { value: '#fef9f2' },
            100: { value: '#fef2e5' },
            200: { value: '#fde5cb' },
            300: { value: '#fcd8b1' },
            400: { value: '#fbcb97' },
            500: { value: '#F58E2E' },
            600: { value: '#F78012' },
            700: { value: '#c4650e' },
            800: { value: '#914b0a' },
            900: { value: '#5e3007' },
            950: { value: '#3d1f04' },
          },
          gray: {
            50: { value: '#f8f9fa' },
            100: { value: '#e9ecef' },
            200: { value: '#dee2e6' },
            300: { value: '#ced4da' },
            400: { value: '#adb5bd' },
            500: { value: '#6c757d' },
            600: { value: '#495057' },
            700: { value: '#343a40' },
            800: { value: '#212529' },
            900: { value: '#1a1e21' },
            1000: { value: '#262626' },
            1100: { value: '#0A0A0A' },
          },
        },
        success: {
          50: { value: '#f0f9f4' },
          500: { value: '#22c55e' },
          600: { value: '#16a34a' },
        },
        warning: {
          50: { value: '#fffbeb' },
          500: { value: '#f59e0b' },
          600: { value: '#d97706' },
        },
        error: {
          50: { value: '#fef2f2' },
          500: { value: '#d4183d' },
          600: { value: '#b91c1c' },
        },
        info: {
          50: { value: '#eff6ff' },
          500: { value: '#3b82f6' },
          600: { value: '#2563eb' },
        },
      },

      fonts: {
        body: { value: 'IBM Plex Sans, sans-serif' },
        heading: { value: 'IBM Plex Sans, sans-serif' },
      },

      fontSizes: {
        xl: { value: '32px' },
        headingLg: { value: '32px' },
        headingMd: { value: '26px' },
        headingSm: { value: '21px' },
        body: { value: '16px' },
        label: { value: '14px' },
        minlabel: { value: '12px' },
        mobilelabel: { value: '10px' },
      },

      fontWeights: {
        heading: { value: '700' },
        semibold: { value: '600' },
        medium: { value: '500' },
        regular: { value: '400' },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          value: { base: '{colors.sweetpet.primary.500}', _dark: '{colors.sweetpet.primary.500}' },
        },
        btnHover: {
          value: { base: '{colors.sweetpet.primary.600}', _dark: '{colors.sweetpet.primary.600}' },
        },
        brandBg: {
          value: {
            base: '{colors.sweetpet.primary.50}',
            _dark: 'linear-gradient(135deg, rgba(22, 36, 86, 0.2) 0%, rgba(30, 26, 77, 0.2) 100%)',
          },
        },
        accent: {
          value: { base: '{colors.sweetpet.accent.500}', _dark: '{colors.sweetpet.accent.500}' },
        },
        neutral: {
          value: { base: '{colors.sweetpet.gray.900}', _dark: '{colors.sweetpet.gray.50}' },
        },
        neutralP: {
          value: { base: '{colors.sweetpet.gray.400}', _dark: '{colors.sweetpet.gray.600}' },
        },
        neutralBg: {
          value: { base: '{colors.sweetpet.gray.50}', _dark: '{colors.sweetpet.gray.900}' },
        },
        accentBtn: {
          value: { base: '{colors.sweetpet.accent.500}', _dark: '{colors.sweetpet.grey.800}' },
        },
        accentBtnHover: {
          value: { base: '{colors.sweetpet.accent.600}', _dark: '{colors.sweetpet.gray.700}' },
        },
        headerBg: {
          value: { base: 'white', _dark: 'black' },
        },
        headerBorder: {
          value: { base: '#F3F4F6', _dark: '#26262680' },
        },
        sideBtn: {
          value: { base: '#FFFFFF', _dark: '#2626264D' },
        },
        divider: {
          value: { base: '#E5E5E5', _dark: '#262626' },
        },
        btnAccount: {
          value: { base: 'white', _dark: 'white' },
        },
        btnAccountHover: {
          value: { base: '{colors.sweetpet.primary.100}', _dark: '{colors.sweetpet.primary.600}' },
        },
        colorModeBtn: {
          value: { base: '{colors.sweetpet.accent.500}', _dark: '{colors.sweetpet.primary.50}' },
        },
        tagsForumCard: {
          value: {
            base: '{colors.gray.600}',
            _dark: '{colors.gray.100}',
          },
        },
        authorForumCard: {
          value: {
            base: '{colors.gray.500}',
            _dark: '{colors.gray.100}',
          },
        },
        infoForunCard: {
          value: {
            base: '{colors.gray.500}',
            _dark: '{colors.gray.400}',
          },
        },
        mainTagRForumCard: {
          value: {
            base: '{colors.gray.1100}',
            _dark: '{colors.gray.400}',
          },
        },
        tagBg: {
          value: {
            base: '{colors.sweetpet.gray.50}',
            _dark: '{colors.sweetpet.gray.1000}',
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
