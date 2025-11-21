import { getStatusMessage } from "./utils";
describe("Record Utility Type", () => {
    const runCases = [
        {
            input: "waiting",
            expected: "Awaiting prompt",
        },
    ];
    const submitCases = runCases.concat([
        {
            input: "thinking",
            expected: "Cooking",
        },
        {
            input: "responding",
            expected: "Sending response",
        },
    ]);
    // ❗ Jest không hỗ trợ withSubmit từ file ngoài — tự tạo flag
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i}: should return the correct status message for '${input}'`, () => {
            const message = getStatusMessage(input);
            expect(message).toBe(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map