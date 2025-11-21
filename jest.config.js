const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  transform: {
    ...tsJestTransformCfg,
  },
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src/Chapter-14-ConditionalTypes"], // chỉ tìm test trong thư mục src
  testMatch: ["**/*.test.ts"], // định dạng tên file test
  moduleFileExtensions: ["ts", "js", "json", "node"],
};
