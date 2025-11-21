// findNumUniqueLabels.test.ts
import { findNumUniqueLabels } from "./utils";
describe("findNumUniqueLabels", () => {
    const runCases = [
        {
            labels: ["spam", "urgent", "updates", "spam"],
            expected: 3,
        },
        {
            labels: ["promo", "promo", "promo", "promo"],
            expected: 1,
        },
    ];
    const submitCases = runCases.concat([
        {
            labels: [],
            expected: 0,
        },
        {
            labels: ["finance", "6'5", "blue eyes", "white dragon", "finance"],
            expected: 4,
        },
    ]);
    const withSubmit = false; // đặt true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { labels, expected } = tc;
        it(`Test ${i}: findNumUniqueLabels([${labels.join(", ")}])`, () => {
            const result = findNumUniqueLabels(labels);
            console.log("Inputs:");
            labels.forEach((label) => console.log(`- ${label}`));
            console.log("Expected:", expected);
            console.log("Actual:  ", result);
            expect(result).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Type check / fallback behaviour placeholder", () => {
        const result = findNumUniqueLabels([]);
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