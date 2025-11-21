import { handleSlashCommand } from "./utils";
describe("handleSlashCommand", () => {
    const runCases = [
        ["greet", "Hello! How can I assist you?"],
        ["info", "Sure! Here’s a list of things I can do..."],
    ];
    const submitCases = runCases.concat([["help", "I can help you with that!"]]);
    // ❗ Bật/tắt test mở rộng
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const command = testCases[i][0];
        const expected = testCases[i][1];
        it(`Handles command: ${command}`, () => {
            const result = handleSlashCommand(command);
            console.log("Command:", command);
            console.log("Expected:", expected);
            console.log("Actual:  ", result);
            expect(result).toBe(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map