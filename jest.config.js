module.exports = {
  preset: "react-native",

  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],

  // ✅ Unit-test setup ONLY
  setupFilesAfterEnv: ["./jest.setup.ts"],

  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },

  // 🔥 Transform ES modules that Jest normally ignores
  transformIgnorePatterns: [
    "node_modules/(?!(react-native" +
      "|@react-native" +
      "|@react-navigation" +
      "|@reduxjs/toolkit" +
      "|redux-persist" +
      "|immer" +
      "|react-native-linear-gradient" +
      "|react-native-reanimated" + // ✅ Add Reanimated here
      "|react-native-worklets" +
      "|react-native-haptic-feedback" +
      ")/)",
  ],

  testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.(ts|tsx|js|jsx)$",

  // 🔥 IGNORE E2E COMPLETELY
  testPathIgnorePatterns: [
    "/node_modules/",
    "/android/",
    "/ios/",
    "/e2e/", // ✅ THIS FIXES EVERYTHING
  ],

  moduleNameMapper: {
    "\\.(jpg|jpeg|png|gif|svg)$": "<rootDir>/__mocks__/fileMock.js",
  },

  collectCoverage: true,
  coverageReporters: ["json", "lcov", "text", "clover"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx,js,jsx}",
    "!src/**/*.d.ts",
    "!src/**/index.{ts,tsx,js,jsx}",
    "!src/**/types.{ts,tsx,js,jsx}",
    "!src/**/constants.{ts,tsx,js,jsx}",
    "!src/**/styles.{ts,tsx,js,jsx}",
    "!src/**/__tests__/**",
  ],
};
