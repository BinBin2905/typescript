import { formatTicket } from "./utils";
describe("formatTicket", () => {
    const runCases = [
        {
            input: [1, "Can't turn off capslock for login", "WONTFIX"],
            expected: "#1 Can't turn off capslock for login [WONTFIX]",
        },
        {
            input: [2, "Electrical outlet missing for charging", "CRIT"],
            expected: "#2 Electrical outlet missing for charging [CRIT]",
        },
    ];
    const submitCases = runCases.concat([
        {
            input: [3, "Account locked after capslock mishap", "RESOLVED"],
            expected: "#3 Account locked after capslock mishap [RESOLVED]",
        },
        {
            input: [4, "Phone crushed by toilet seat", "REPLACE"],
            expected: "#4 Phone crushed by toilet seat [REPLACE]",
        },
    ]);
    // ❗ Bạn tự bật/ tắt để kiểm thử đầy đủ
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i}`, () => {
            const result = formatTicket(input);
            console.log("Input:");
            console.log(`  - ID: ${input[0]}`);
            console.log(`  - Comment: ${input[1]}`);
            console.log(`  - Label: ${input[2]}`);
            console.log(`Expected: ${expected}`);
            console.log(`Actual:   ${result}`);
            // ✔ Jest assertion
            expect(result).toBe(expected);
        });
        console.log("---------------------------------");
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map