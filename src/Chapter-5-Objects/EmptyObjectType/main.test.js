// processMail.test.ts
import { processMail } from "./utils";
describe("processMail", () => {
    const runCases = [
        {
            mail: {
                from: { name: "Ganondorf", domain: "hyrule.com" },
                to: [
                    { name: "zelda", domain: "hyrule.com" },
                    { name: "link", domain: "hyrule.com" },
                ],
                cc: [{ name: "navi", domain: "hyrule.com" }],
                subject: "Seize the Triforce",
                body: "Meet me at the Temple of Time at midnight.",
                urgent: true,
            },
            expected: `FROM: Ganondorf@hyrule.com
TO: zelda@hyrule.com,link@hyrule.com
CC: navi@hyrule.com
SUBJECT: [URGENT] Seize the Triforce
BODY: Meet me at the Temple of Time at midnight.`,
        },
    ];
    const submitCases = runCases.concat([
        {
            mail: {
                from: { name: "link", domain: "hyrule.com" },
                to: [{ name: "zelda", domain: "hyrule.com" }],
                cc: [{ name: "navi", domain: "hyrule.com" }],
                subject: "LOL",
                body: "I'm not going haha",
                urgent: false,
            },
            expected: `FROM: link@hyrule.com
TO: zelda@hyrule.com
CC: navi@hyrule.com
SUBJECT: LOL
BODY: I'm not going haha`,
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy cả submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { mail, expected } = tc;
        it(`Test ${i}: processMail(mail)`, () => {
            const result = processMail(mail);
            console.log("Expected:");
            console.log(expected);
            console.log("");
            console.log("Actual:");
            console.log(result);
            expect(result).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Type-check / fallback behaviour placeholder", () => {
        const result = processMail({
            from: { name: "test", domain: "example.com" },
            to: [{ name: "user", domain: "example.com" }],
            subject: "Test Subject",
            body: "Test Body",
            urgent: false,
            cc: [],
        });
        expect(typeof result).toBe("string");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map