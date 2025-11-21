import { activateModel } from "./utils";
describe("activateModel", () => {
    const runCases = [
        {
            model: {
                version: "3.5",
                search: false,
            },
            expected: "Activated model Skippity version 3.5 with searching disabled",
        },
        {
            model: {
                version: "3.14",
                think: false,
            },
            expected: "Activated model Jean version 3.14 with thinking disabled",
        },
        {
            model: {
                version: "2",
                think: true,
            },
            expected: "Activated model Jean version 2 with thinking enabled",
        },
    ];
    const submitCases = runCases.concat([
        {
            model: {
                version: "4s",
                search: true,
            },
            expected: "Activated model Skippity version 4s with searching enabled",
        },
    ]);
    // ❗ Jest không có withSubmit → tự đặt biến
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { model, expected } = testCases[i];
        it(`Test ${i + 1}`, () => {
            const actual = activateModel(model);
            expect(actual).toBe(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map