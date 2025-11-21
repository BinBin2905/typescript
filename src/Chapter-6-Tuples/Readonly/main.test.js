import { resolveTicket } from "./utils";
describe("resolveTicket", () => {
    const runCases = [
        {
            input: [1, "Delivery package missing", true, false],
            expected: [1, "Delivery package missing", true, true],
        },
        {
            input: [2, "Package contained tuna fish", false, true],
            expected: [2, "Package contained tuna fish", false, true],
        },
    ];
    const submitCases = runCases.concat([
        {
            input: [3, "Boots is hungry", false, false],
            expected: [3, "Boots is hungry", false, true],
        },
        {
            input: [4, "Send salmon!", true, true],
            expected: [4, "Send salmon!", true, true],
        },
    ]);
    // ❗ Bạn có thể bật lên để test toàn bộ
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i}`, () => {
            console.log("Inputs:");
            input.forEach((val, idx) => console.log(`  ${idx}. ${val} (${typeof val})`));
            console.log("Expected:");
            expected.forEach((val, idx) => console.log(`  ${idx}. ${val} (${typeof val})`));
            console.log("");
            const actual = resolveTicket(input);
            console.log("Actual:");
            actual.forEach((val, idx) => console.log(`  ${idx}. ${val} (${typeof val})`));
            // ✔ This is Jest
            expect(actual).toEqual(expected);
        });
        console.log("---------------------------------");
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map