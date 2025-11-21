// estimateResponseTime.test.ts
import { estimateResponseTime } from "./utils";
describe("estimateResponseTime", () => {
    const runCases = [
        { expected: 3 },
        { promptLength: 200, expected: 4 },
        { promptLength: 150, modelType: "image", expected: 8 },
        { promptLength: 50, modelType: "code", expected: 6 },
    ];
    const submitCases = runCases.concat([
        { promptLength: 300, expected: 5 },
        // deliberately missing promptLength to test default promptLength
        { modelType: "image", expected: 7 },
        { promptLength: 80, modelType: "code", expected: 7 },
    ]);
    const withSubmit = false; // nếu bạn muốn test thêm submitCases thì đặt true
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { promptLength, modelType, expected } = tc;
        it(`Test ${i}: estimateResponseTime(${promptLength ?? "default"}, ${modelType ?? "default"})`, () => {
            const result = estimateResponseTime(promptLength, modelType);
            console.log(`Prompt Length: ${promptLength !== undefined ? promptLength : "default (100)"}`);
            console.log(`Model Type: ${modelType !== undefined ? modelType : "default ('text')"}`);
            console.log(`Expected: ${expected} seconds`);
            console.log(`Result:   ${result} seconds`);
            expect(result).toBe(expected);
        });
    });
    it("Default parameter check - no parameters", () => {
        const result = estimateResponseTime();
        console.log("Default parameters test passed: can call with no parameters");
        expect(typeof result).toBe("number");
    });
    it("Default parameter check - one parameter", () => {
        const result = estimateResponseTime(250);
        console.log("Default parameters test passed: can call with just promptLength");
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