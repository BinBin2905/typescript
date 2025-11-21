// utils.test.js
import { setPreference, MailPreferences } from "./utils";

describe("setPreference", () => {
  const runCases = [
    {
      preferences: {
        darkMode: true,
        outOfOffice: true,
        doNotDisturb: true,
      } as MailPreferences,
      key: "darkMode",
      value: false,
      expected: true,
    },
    {
      preferences: {
        outOfOffice: false,
        doNotDisturb: true,
      } as MailPreferences,
      key: "autoReply",
      value: true,
      expected: false,
    },
  ];

  const submitCases = runCases.concat([
    {
      preferences: {} as MailPreferences,
      key: "markUnread",
      value: true,
      expected: false,
    },
    {
      preferences: {
        attachSignature: true,
        formatOnSave: true,
      } as MailPreferences,
      key: "formatOnSave",
      value: false,
      expected: true,
    },
  ]);

  // Giả sử “withSubmit” là một biến để bật/bỏ cú pháp submit
  const withSubmit = false;

  const testCases = withSubmit ? submitCases : runCases;

  testCases.forEach(({ preferences, key, value, expected }, idx) => {
    it(`Test ${idx}`, () => {
      const result = setPreference(preferences, key, value);
      expect(result).toBe(expected);
    });
  });

  if (!withSubmit) {
    const numSkipped = submitCases.length - testCases.length;
    if (numSkipped > 0) {
      console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
  }
});
