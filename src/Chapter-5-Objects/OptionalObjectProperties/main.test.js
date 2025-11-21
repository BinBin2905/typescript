// processMail.test.ts
import { processMail } from "./utils";
describe("processMail", () => {
    const runCases = [
        {
            mail: {
                from: "winston@support.ai",
                to: ["captainfalcon@example.com", "laughinglast@example.com"],
                subject: "The Gathering",
                body: "The magical nexus has begun",
                urgent: true,
            },
            expected: `FROM: winston@support.ai
TO: captainfalcon@example.com,laughinglast@example.com
SUBJECT: [URGENT] The Gathering
BODY: The magical nexus has begun`,
        },
    ];
    const submitCases = runCases.concat([
        {
            mail: {
                from: "dan.g@support.ai",
                to: ["dan.h@example.com"],
                subject: "Beach weather",
                body: "bring your sunscreen and flip flops",
                urgent: false,
                cc: ["waseem@support.ai", "alex@support.ai"],
            },
            expected: `FROM: dan.g@support.ai
TO: dan.h@example.com
CC: waseem@support.ai,alex@support.ai
SUBJECT: Beach weather
BODY: bring your sunscreen and flip flops`,
        },
    ]);
    const withSubmit = false; // đặt true nếu bạn muốn chạy cả submitCases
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