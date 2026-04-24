module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      '@react-native|' +
      'react-native|' +
      '@react-native-community|' +
      '@react-navigation|' +
      'react-native-screens|' +
      'react-native-safe-area-context' +
      ')/)',
  ],
  moduleNameMapper: {
    '^react-native-screens$': '<rootDir>/__mocks__/react-native-screens.js',
    '^@core/(.*)$': '<rootDir>/src/core/$1',
    '^@domain/(.*)$': '<rootDir>/src/domain/$1',
    '^@infrastructure/(.*)$': '<rootDir>/src/infrastructure/$1',
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@navigation/(.*)$': '<rootDir>/src/navigation/$1',
  },
};
