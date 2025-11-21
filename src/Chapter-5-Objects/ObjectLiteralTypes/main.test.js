// processMail.test.ts
import { processMail } from "./utils";
describe("processMail", () => {
    const runCases = [
        {
            mail: {
                from: "dan@support.ai",
                to: ["rock@example.com", "star@example.com"],
                subject: "Re: vim",
                body: "Enable vim mode in settings",
                urgent: false,
            },
            expected: `FROM: dan@support.ai
TO: rock@example.com,star@example.com
SUBJECT: Re: vim
BODY: Enable vim mode in settings`,
        },
    ];
    const submitCases = runCases.concat([
        {
            mail: {
                from: "hunter@support.ai",
                to: ["yourmajesty@example.com", "beast@example.com"],
                subject: "Stolen Karma",
                body: "Your karma was stolen by a sarcastic llama",
                urgent: true,
            },
            expected: `FROM: hunter@support.ai
TO: yourmajesty@example.com,beast@example.com
SUBJECT: [URGENT] Stolen Karma
BODY: Your karma was stolen by a sarcastic llama`,
        },
    ]);
    const withSubmit = false; // đặt true nếu bạn muốn chạy cả submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { mail, expected } = tc;
        it(`Test ${i}: processMail(${JSON.stringify(mail)})`, () => {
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
    it("Type check / default behavior placeholder", () => {
        const result = processMail({
            from: "test@support.ai",
            to: ["user@example.com"],
            subject: "Test",
            body: "Testing",
            urgent: false,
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