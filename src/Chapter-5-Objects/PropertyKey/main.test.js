// isSecure.test.ts
import { isSecure, BIOMETRIC_LOCK, TWO_FACTOR } from "./utils";
describe("isSecure", () => {
    const runCases = [
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: false,
                [BIOMETRIC_LOCK]: true,
                [TWO_FACTOR]: true,
                bloodType: "A+",
                organDonor: true,
            },
            expected: true,
        },
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: false,
                [BIOMETRIC_LOCK]: true,
                [TWO_FACTOR]: false,
                signature: "Jonathan Harker",
                lawyer: true,
            },
            expected: true,
        },
    ];
    const submitCases = [
        ...runCases,
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: true,
                [BIOMETRIC_LOCK]: false,
                [TWO_FACTOR]: true,
                template: "To whom it may concern",
            },
            expected: true,
        },
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: true,
                [BIOMETRIC_LOCK]: false,
                [TWO_FACTOR]: false,
                theme: "dracula",
            },
            expected: false,
        },
    ];
    const withSubmit = process.env.WITH_SUBMIT === "true";
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach(({ preferences, expected }, idx) => {
        it(`Test #${idx}`, () => {
            // (tuỳ chọn) log thông tin để debug
            console.log("Inputs:");
            console.log("- Mail Preferences:");
            Object.entries(preferences).forEach(([key, value]) => {
                console.log(`  - ${key}: ${value}`);
            });
            const result = isSecure(preferences);
            console.log("Expected:", expected);
            console.log("Actual:  ", result);
            expect(result).toBe(expected);
        });
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map