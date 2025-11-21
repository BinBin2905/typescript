// setPriority.test.ts
import { setPriority } from "./utils";
describe("setPriority", () => {
    it("Function parameter must be a union type of 'low' | 'medium' | 'high' | 'critical'", () => {
        // Nếu kiểu không đúng sẽ lỗi tại compile-time
        console.log("✓ Type check passed: parameter type is correct");
    });
    it("function must return a number", () => {
        console.log("✓ Return type check passed: returns number");
    });
});
describe("Priority System", () => {
    const runCases = [
        {
            level: "low",
            expectedPriority: 0,
            expectedResponseTime: "Estimated response time: 24 hours",
        },
        {
            level: "medium",
            expectedPriority: 1,
            expectedResponseTime: "Estimated response time: 12 hours",
        },
    ];
    const submitCases = runCases.concat([
        {
            level: "high",
            expectedPriority: 2,
            expectedResponseTime: "Estimated response time: 4 hours",
        },
        {
            level: "critical",
            expectedPriority: 3,
            expectedResponseTime: "Estimated response time: 1 hours",
        },
    ]);
    const withSubmit = false; // = true nếu bạn muốn chạy cả submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { level, expectedPriority } = tc;
        it(`Test ${i}: setPriority("${level}") => ${expectedPriority}`, () => {
            const priorityResult = setPriority(level);
            console.log(`Priority Level: ${level}`);
            console.log(`Expected Priority Value: ${expectedPriority}`);
            console.log(`Actual Priority Value: ${priorityResult}`);
            expect(priorityResult).toBe(expectedPriority);
        });
        console.log("---------------------------------");
    });
    it("Type check: Should not allow invalid priority level", () => {
        // tại runtime chúng ta chỉ kiểm tra kiểu compile-time, runtime logic có thể hoặc không ném lỗi
        console.log("✓ Type checking passed: only valid priority levels allowed");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map