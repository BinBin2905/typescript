import { getTicketCount, } from "./utils";
describe("getTicketCount", () => {
    const runCases = [
        [{ id: 623, role: "agent", assignedTickets: 5 }, 5],
        [{ id: 212, role: "admin", assignedTickets: 10 }, 10],
        [{ id: 111, role: "customer", submittedTickets: 2 }, 2],
    ];
    const submitCases = runCases.concat([
        [{ id: 420, role: "admin", assignedTickets: 10 }, 10],
    ]);
    // ❗Bật/tắt test mở rộng
    const withSubmit = false;
    // ----------------------------
    //  Type-level tests
    // ----------------------------
    it("Should take SupportAgentUser type as a parameter", () => {
    });
    it("Should properly handle different user roles", () => {
    });
    console.log();
    // ----------------------------
    //  Runtime tests
    // ----------------------------
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const [input, expected] = testCases[i];
        console.log(`User ID: ${input.id}`);
        console.log(`Role:    ${input.role}`);
        if (input.role === "agent" || input.role === "admin") {
            console.log(`Tickets: ${input.assignedTickets}`);
        }
        if (input.role === "customer") {
            console.log(`Tickets: ${input.submittedTickets}`);
        }
        console.log(`Expected Ticket Count: ${expected}`);
        it(`Returns ${expected} for role: ${input.role}`, () => {
            const result = getTicketCount(input);
            expect(result).toBe(expected);
        });
        console.log();
    }
    // ----------------------------
    //  Skip report
    // ----------------------------
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map