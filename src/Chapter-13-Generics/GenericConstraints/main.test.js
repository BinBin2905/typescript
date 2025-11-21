import { pluckEmails } from "./utils";
describe("pluckEmails", () => {
    const runCases = [
        {
            input: [{ email: "frodo@shire.net" }],
            expected: ["frodo@shire.net"],
        },
        {
            input: [{ email: "sam@shire.net" }, { email: "rosie@hobbiton.org" }],
            expected: ["sam@shire.net", "rosie@hobbiton.org"],
        },
    ];
    const submitCases = runCases.concat([
        {
            input: [],
            expected: [],
        },
        {
            input: [
                { email: "gandalf@valinor.io" },
                { email: "aragorn@gondor.gov" },
                { email: "legolas@woodland.elves" },
            ],
            expected: [
                "gandalf@valinor.io",
                "aragorn@gondor.gov",
                "legolas@woodland.elves",
            ],
        },
    ]);
    // ❗ Jest không có withSubmit từ unit_test → tự set
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i}`, () => {
            const actual = pluckEmails(input);
            expect(actual).toEqual(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map