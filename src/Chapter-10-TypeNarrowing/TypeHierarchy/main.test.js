import { respondToSentiment } from "./utils";
describe("respondToSentiment", () => {
    const runCases = [
        {
            input: "happy",
            expected: {
                message: "Hooray!",
                notify: false,
            },
        },
        {
            input: "dissatisfied",
            expected: {
                message: "We are sorry.",
                notify: false,
            },
        },
        {
            input: "satisfied",
            expected: {
                message: "We are glad.",
                notify: false,
            },
        },
    ];
    const submitCases = runCases.concat([
        {
            input: "angry",
            expected: {
                message: "We apologize. A manager will contact you.",
                notify: true,
            },
        },
    ]);
    // ❗ Define local withSubmit (Jest doesn't provide it)
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i + 1}: respondToSentiment("${input}")`, () => {
            const actual = respondToSentiment(input);
            expect(actual.message).toBe(expected.message);
            expect(actual.notify).toBe(expected.notify);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map