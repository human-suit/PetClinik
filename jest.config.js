export default {
  preset: 'ts-jest',
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['./jest.setup.ts', '@testing-library/jest-dom'],
  transform: {
    '^.+\\.(ts|tsx)?$': ['ts-jest', { diagnostics: { ignoreCodes: ['TS151001'] } }],
    '^.+\\.(js|jsx)$': 'babel-jest',
    '^.+\\.svg$': '<rootDir>/test/jest/svgTransform.cjs',
  },
  moduleNameMapper: {
    '^@/shared/config/env$': '<rootDir>/test/__mocks__/env.ts',
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@pages/(.*)$': '<rootDir>/src/pages/$1',
    '^@widgets/(.*)$': '<rootDir>/src/widgets/$1',
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@entities/(.*)$': '<rootDir>/src/entities/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1',
    '^@api/(.*)$': '<rootDir>/src/shared/services/$1',
    '^@test/(.*)$': '<rootDir>/src/test/$1',
    '.+\\.(png|jpg|jpeg|gif|webp|ttf|woff|woff2|eot|mp4|webm|wav|mp3|m4a|aac|oga|jfif)$':
      '<rootDir>/test/__mocks__/fileMock.js',
    '\\.(css|less|scss|sss|styl)$': 'identity-obj-proxy',
  },
  transformIgnorePatterns: ['<rootDir>/node_modules/'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};
