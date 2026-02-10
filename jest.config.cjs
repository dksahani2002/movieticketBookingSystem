module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",

  testMatch: ["**/tests/**/*.test.js"],

  collectCoverage: true,

  collectCoverageFrom: [
    "src/domain/**/*.ts",
    "src/usecases/**/*.ts",
  ],

  coveragePathIgnorePatterns: [
    "/node_modules/",
    "src/controllers/",
    "src/middleware/",
    "src/infrastructure/",
    "src/ports/",
    "src/index.ts",
    "src/app.ts",
    "src/server.ts",
  ],

  coverageThreshold: {
    global: {
      statements: 80,
      branches: 60,
      functions: 80,
      lines: 80,
    },
  },
};