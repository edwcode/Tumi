module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@core': './src/core',
          '@domain': './src/domain',
          '@infrastructure': './src/infrastructure',
          '@features': './src/features',
          '@navigation': './src/navigation',
        },
      },
    ],
  ],
};
