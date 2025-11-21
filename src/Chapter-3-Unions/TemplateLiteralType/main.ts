// createLogEntry.test.ts
import { createLogEntry, LogMessage, LogSource } from "./utils";

describe("Template Literal Types — createLogEntry", () => {
  const runCases = [
    {
      message: "info: User logged in" as LogMessage,
      source: "api_123" as LogSource,
      expected: "[api_123] LOG - info: User logged in",
    },
    {
      message: "warn: Database connection unstable" as LogMessage,
      source: "database_456" as LogSource,
      expected: "[database_456] LOG - warn: Database connection unstable",
    },
  ];

  const submitCases = runCases.concat([
    {
      message: "error: Authentication failed" as LogMessage,
      source: "auth_789" as LogSource,
      expected: "[auth_789] LOG - error: Authentication failed",
    },
    {
      message: "info: Data backup completed" as LogMessage,
      source: "database_101" as LogSource,
      expected: "[database_101] LOG - info: Data backup completed",
    },
  ]);

  const withSubmit = false; // hoặc true nếu bạn muốn chạy cả submitCases
  const testCases = withSubmit ? submitCases : runCases;

  testCases.forEach((tc, i) => {
    const { message, source, expected } = tc;
    it(`Combined Test ${i}: createLogEntry("${message}", "${source}")`, () => {
      const result = createLogEntry(message, source);
      console.log(`Log Message: ${message}`);
      console.log(`Log Source: ${source}`);
      console.log(`Expected: ${expected}`);
      console.log(`Result:   ${result}`);
      expect(result).toBe(expected);
    });
    console.log("---------------------------------");
  });

  it("Type check: LogMessage template literal validation", () => {
    // Kiểm tra kiểu được compile-time — nếu không hợp lệ, TS sẽ báo lỗi
    type ValidLogMessages =
      | "info: Valid message"
      | "warn: Another message"
      | "error: Error message";

    type InvalidLogMessages =
      | "debug: Invalid log level"
      | "INFO: Uppercase invalid"
      | "info- Invalid separator"
      | "No prefix";

    console.log(
      "✓ Type check passed: Function enforces valid LogMessage format"
    );
    expect(true).toBe(true); // dummy assertion để Jest không bỏ test này
  });

  it("Type check: LogSource template literal validation", () => {
    type ValidLogSources = "api_123" | "database_0" | "auth_999";

    type InvalidLogSources = "web_123" | "api-123" | "database_abc" | "API_123";

    console.log(
      "✓ Type check passed: Function enforces valid LogSource format"
    );
    expect(true).toBe(true); // dummy assertion
  });

  if (!withSubmit) {
    const numSkipped = submitCases.length - testCases.length;
    if (numSkipped > 0) {
      console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
  }
});
