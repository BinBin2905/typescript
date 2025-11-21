// configurePreferences.test.ts
import { MailPreferences, configurePreferences } from "./utils";

describe("configurePreferences", () => {
  interface TestCase {
    input:
      | [boolean, boolean]
      | [boolean, string]
      | [boolean, boolean, boolean, string]
      | [boolean, string, boolean, string];
    expected: MailPreferences;
  }

  const runCases: TestCase[] = [
    {
      input: [false, true],
      expected: {
        doNotDisturb: false,
        outOfOffice: true,
      },
    },
    {
      input: [true, false, true, "catppuccin"],
      expected: {
        doNotDisturb: true,
        outOfOffice: false,
        useSystemTheme: true,
        theme: "catppuccin",
      },
    },
  ];

  const submitCases: TestCase[] = [
    ...runCases,
    {
      input: [true, "tokyonight", true, "dark"],
      expected: {
        doNotDisturb: false,
        outOfOffice: false,
        useSystemTheme: true,
        theme: "tokyonight",
      },
    },
  ];

  const withSubmit = process.env.WITH_SUBMIT === "true"; // hoặc bạn cấu hình bật/tắt khác
  const testCases = withSubmit ? submitCases : runCases;

  testCases.forEach(({ input, expected }, idx) => {
    it(`Test #${idx}`, () => {
      // (Optionally) log cho debug
      console.log("Inputs:");
      console.log("- configurePreferences arguments:", ...input);

      const result = configurePreferences(
        ...(input as Parameters<typeof configurePreferences>)
      );

      console.log("Expected:");
      Object.entries(expected).forEach(([k, v]) =>
        console.log(`  - ${k}: ${v}`)
      );
      console.log("");
      console.log("Actual:");
      Object.entries(result).forEach(([k, v]) => console.log(`  - ${k}: ${v}`));

      expect(result).toEqual(expected);
    });
  });

  if (!withSubmit) {
    const numSkipped = submitCases.length - testCases.length;
    if (numSkipped > 0) {
      console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
  }
});
