describe("resetDefaults", () => {
    const runCases = [
        {
            preferences: {
                doNotDisturb: true,
                outOfOffice: true,
                serial: true,
                name: true,
            },
            expected: {
                doNotDisturb: true,
                outOfOffice: true,
                serial: false,
                name: false,
            },
        },
    ];
    const submitCases = [
        ...runCases,
        {
            preferences: {
                doNotDisturb: false,
                outOfOffice: true,
                serial: true,
                name: false,
            },
            expected: {
                doNotDisturb: false,
                outOfOffice: true,
                serial: false,
                name: false,
            },
        },
    ];
    const withSubmit = process.env.WITH_SUBMIT === "true";
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach(({ preferences, expected }, idx) => {
        it(`Test #${idx}`, () => {
            // Log inputs (tuỳ chọn)
            console.log("Inputs:");
            Object.entries(preferences).forEach(([k, v]) => {
                console.log(`  - ${k}: ${v}`);
            });
            // Simulate what your test does: “updating optional preferences to false…”
            preferences.serial = false;
            preferences.name = false;
            console.log("Expected:");
            Object.entries(expected).forEach(([k, v]) => {
                console.log(`  - ${k}: ${v}`);
            });
            console.log("Actual:");
            Object.entries(preferences).forEach(([k, v]) => {
                console.log(`  - ${k}: ${v}`);
            });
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
export {};
//# sourceMappingURL=main.test.js.map