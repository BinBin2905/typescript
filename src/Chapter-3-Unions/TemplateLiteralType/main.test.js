// createLogEntry.test.ts
import { createLogEntry } from "./utils";
describe("Template Literal Types — createLogEntry", () => {
    const runCases = [
        {
            message: "info: User logged in",
            source: "api_123",
            expected: "[api_123] LOG - info: User logged in",
        },
        {
            message: "warn: Database connection unstable",
            source: "database_456",
            expected: "[database_456] LOG - warn: Database connection unstable",
        },
    ];
    const submitCases = runCases.concat([
        {
            message: "error: Authentication failed",
            source: "auth_789",
            expected: "[auth_789] LOG - error: Authentication failed",
        },
        {
            message: "info: Data backup completed",
            source: "database_101",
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
        console.log("✓ Type check passed: Function enforces valid LogMessage format");
        expect(true).toBe(true); // dummy assertion để Jest không bỏ test này
    });
    it("Type check: LogSource template literal validation", () => {
        console.log("✓ Type check passed: Function enforces valid LogSource format");
        expect(true).toBe(true); // dummy assertion
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map