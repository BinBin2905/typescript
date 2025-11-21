// newMailPreferences.test.ts
import { newMailPreferences } from "./utils";
describe("newMailPreferences", () => {
    const runCases = [
        {
            preferences: { ...newMailPreferences },
            expected: {
                doNotDisturb: false,
                outOfOffice: false,
                signature: "Boots, Support.ai Wizard Bear",
                theme: "dark",
            },
        },
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: false,
                signature: newMailPreferences.signature,
            },
            expected: {
                doNotDisturb: true,
                outOfOffice: false,
                signature: "Boots, Support.ai Wizard Bear",
            },
        },
    ];
    const submitCases = [
        ...runCases,
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: true,
                theme: newMailPreferences.theme,
            },
            expected: {
                doNotDisturb: false,
                outOfOffice: true,
                theme: "dark",
            },
        },
    ];
    const withSubmit = process.env.WITH_SUBMIT === "true"; // hoặc bạn cấu hình bật/tắt khác
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach(({ preferences, expected }, idx) => {
        it(`Test #${idx}`, () => {
            // (Optionally) log for debug
            console.log("Expected:");
            Object.entries(expected).forEach(([k, v]) => console.log(`  - ${k}: ${v}`));
            console.log("");
            console.log("Actual:");
            Object.entries(preferences).forEach(([k, v]) => console.log(`  - ${k}: ${v}`));
            expect(preferences).toEqual(expected);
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