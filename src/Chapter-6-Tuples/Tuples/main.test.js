import { createTicket } from "./utils";
describe("createTicket", () => {
    const runCases = [
        {
            prevTicket: 0,
            comment: "Critical help needed",
            expected: [1, "Critical help needed", true],
        },
        {
            prevTicket: 1,
            comment: "Salmon is missing",
            expected: [2, "Salmon is missing", false],
        },
    ];
    const submitCases = runCases.concat([
        {
            prevTicket: 2,
            comment: "Call animal control",
            expected: [3, "Call animal control", false],
        },
        {
            prevTicket: 3,
            comment: "Bear at critical mass!",
            expected: [4, "Bear at critical mass!", true],
        },
    ]);
    // ❗ Bạn có thể tự chỉnh true/false giống file main.test.ts bạn gửi
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { prevTicket, comment, expected } = testCases[i];
        it(`Test ${i}`, () => {
            const result = createTicket(prevTicket, comment);
            console.log("Inputs:");
            console.log(`  - Previous Ticket: ${prevTicket}`);
            console.log(`  - Comment: ${comment}`);
            console.log("Expected:");
            expected.forEach((value, idx) => {
                console.log(`  ${idx}. ${value} (${typeof value})`);
            });
            console.log("\nActual:");
            result.forEach((value, idx) => {
                console.log(`  ${idx}. ${value} (${typeof value})`);
            });
            expect(result).toEqual(expected);
        });
        console.log("---------------------------------");
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map