// utils.test.ts
import { canContact } from "./utils";
describe("canContact", () => {
    const runCases = [
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: false,
                theme: "dark",
            },
            expected: true,
        },
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: false,
                delayDelivery: true,
            },
            expected: false,
        },
    ];
    const submitCases = [
        ...runCases,
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: true,
                formatOnSave: true,
            },
            expected: false,
        },
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: true,
                signature: "Miss All-Sunday",
            },
            expected: false,
        },
    ];
    const withSubmit = process.env.WITH_SUBMIT === "true"; // hoặc bạn xác định cách khác để bật/tắt submit
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach(({ preferences, expected }, idx) => {
        it(`Test ${idx}`, () => {
            // Arrange (Inputs logged if cần)
            // Act
            const result = canContact(preferences);
            // Assert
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