module.exports = {
  preset: '@react-native/jest-preset',
  displayName: 'feature-instructor',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-.*|core)/)',
  ],
};
