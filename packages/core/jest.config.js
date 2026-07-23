module.exports = {
  preset: '@react-native/jest-preset',
  displayName: 'core',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-.*)/)',
  ],
};
