// formatLabels.test.ts
import { formatLabels } from "./utils";
describe("formatLabels", () => {
    const runCases = [
        {
            labels: ["urgent", "critical", "important"],
            expected: "Labels: urgent, critical, important",
        },
        {
            labels: ["wontfix"],
            expected: "Label: wontfix",
        },
    ];
    const submitCases = runCases.concat([
        {
            labels: [],
            expected: "No Labels",
        },
        {
            labels: ["stonewall", "help-needed"],
            expected: "Labels: stonewall, help-needed",
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { labels, expected } = tc;
        it(`Test ${i}: formatLabels(${labels
            .map((l) => `"${l}"`)
            .join(", ")})`, () => {
            const result = formatLabels(...labels);
            console.log("Labels:");
            labels.forEach((label) => console.log(`- ${label}`));
            console.log("Expected:");
            console.log(expected);
            console.log("Actual:");
            console.log(result);
            expect(result).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Default scenario check: handles empty labels array appropriately", () => {
        const result = formatLabels();
        // Tuỳ cách bạn muốn xử lý khi không truyền tham số — kiểm tra kiểu hoặc giá trị mặc định
        expect(typeof result).toBe("string");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map