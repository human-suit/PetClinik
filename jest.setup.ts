import '@testing-library/jest-dom';

// Полезный полифилл structuredClone
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = (obj: any) => {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch {
      return obj;
    }
  };
}

// Мок для matchMedia (для next-themes и Chakra)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }),
});
