// processMail.test.ts
import { processMail } from "./utils";
describe("processMail", () => {
    const runCases = [
        {
            mail: {
                from: "allan@support.ai",
                to: ["pear2pear@example.com", "baker@example.com"],
                subject: "Salmon delivery",
                body: "We need more salmon or else",
                urgent: true,
                cc: ["ballan@support.ai", "boots@support.ai"],
            },
            expected: `FROM: allan@support.ai
TO: pear2pear@example.com,baker@example.com
CC: ballan@support.ai,boots@support.ai
SUBJECT: [URGENT] Salmon delivery
BODY: We need more salmon or else`,
        },
    ];
    const submitCases = runCases.concat([
        {
            mail: {
                from: "waseem@support.ai",
                to: ["david@example.com"],
                subject: "llama llama",
                body: "LLAMA llama llama llama",
                urgent: false,
                cc: ["hunter@support.ai", "lane@support.ai"],
            },
            expected: `FROM: waseem@support.ai
TO: david@example.com
CC: hunter@support.ai,lane@support.ai
SUBJECT: llama llama
BODY: LLAMA llama llama llama`,
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { mail, expected } = tc;
        it(`Test ${i}: processMail(mail)`, () => {
            const actual = processMail(mail);
            console.log("Expected:");
            console.log(expected);
            console.log("");
            console.log("Actual:");
            console.log(actual);
            expect(actual).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Type check / default behaviour placeholder", () => {
        const result = processMail({
            from: "test@support.ai",
            to: ["user@example.com"],
            subject: "Test",
            body: "Testing",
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