import { summarizeFeedback } from "./utils";
describe("summarizeFeedback", () => {
    const runCases = [
        {
            input: [{ id: "abigail", text: "More purple chests please." }],
            expected: ["More purple chests please."],
        },
        {
            input: [
                { id: "demetrius", text: "Greenhouse works great." },
                { id: "leah", text: "Too many slimes near the cabin." },
            ],
            expected: ["Greenhouse works great.", "Too many slimes near the cabin."],
        },
    ];
    const submitCases = runCases.concat([
        {
            input: [],
            expected: [],
        },
        {
            input: [
                { id: "sebastian", text: "Needs more rain." },
                { id: "emily", text: "Too many geodes." },
                { id: "penny", text: "Library hours unclear." },
            ],
            expected: [
                "Needs more rain.",
                "Too many geodes.",
                "Library hours unclear.",
            ],
        },
    ]);
    // ❗ Jest không hỗ trợ withSubmit từ unit_test → tự định nghĩa
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { input, expected } = testCases[i];
        it(`Test ${i}`, () => {
            const actual = summarizeFeedback(input);
            expect(actual).toEqual(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map