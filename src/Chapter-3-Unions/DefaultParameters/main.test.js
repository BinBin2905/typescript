import { getTicketInfo } from "./utils";
describe("getTicketInfo", () => {
    // Test các case chính
    const runCases = [
        {
            id: 42,
            expected: "Processing ticket: 42",
        },
        {
            id: "SUPPORT-123",
            expected: "Processing ticket: 123",
        },
    ];
    const submitCases = runCases.concat([
        {
            id: 9999,
            expected: "Processing ticket: 9999",
        },
        {
            id: "BACKEND-986",
            expected: "Processing ticket: 986",
        },
    ]);
    it("Function parameter must be a union type of string | number", () => {
        // Nếu TypeScript kiểm tra không lỗi => passed
        console.log("✓ Type check passed: proper union type is used");
    });
    const withSubmit = false; // hoặc true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { id, expected } = tc;
        it(`Test ${i}: getTicketInfo(${JSON.stringify(id)})`, () => {
            const result = getTicketInfo(id);
            expect(result).toBe(expected);
        });
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - runCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map