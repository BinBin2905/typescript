import { calculateApiCost } from "./utils";
describe("calculateApiCost", () => {
    const runCases = [
        {
            requests: 100,
            tier: "pro",
            expected: 5.0,
        },
        {
            requests: 100,
            expected: 10.0,
        },
        {
            requests: 100,
            tier: "enterprise",
            expected: 3.0,
        },
    ];
    const submitCases = runCases.concat([
        {
            requests: 500,
            expected: 50.0,
        },
        {
            requests: 500,
            tier: "pro",
            expected: 25.0,
        },
        {
            requests: 1000,
            tier: "enterprise",
            expected: 30.0,
        },
    ]);
    const withSubmit = false; // hoặc set true nếu muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { requests, tier, expected } = tc;
        it(`Test ${i}: calculateApiCost(${requests}${tier ? `, "${tier}"` : ""})`, () => {
            const result = calculateApiCost(requests, tier);
            console.log(`Requests: ${requests}`);
            console.log(`Tier: ${tier !== undefined ? tier : "undefined (basic)"}`);
            console.log(`Expected: $${expected.toFixed(2)}`);
            console.log(`Result:   $${result.toFixed(2)}`);
            expect(result).toBe(expected);
        });
    });
    it("Type checking: optional parameter is handled", () => {
        const result = calculateApiCost(100);
        console.log("✓ Type checking passed: optional parameter type handled");
        expect(typeof result).toBe("number");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map