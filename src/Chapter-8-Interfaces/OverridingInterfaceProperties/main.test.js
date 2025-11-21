import { getHighPriorityEvents, } from "./utils";
// ======================================================
// TYPE TESTS
// ======================================================
describe("SystemEvent extensions", () => {
    it("ErrorEvent should extend SystemEvent", () => {
    });
    it("OutageEvent should extend SystemEvent", () => {
    });
    it("OutageEvent.severity should be 'critical'", () => {
        const outage = {
            type: "outage",
            timestamp: 0,
            payload: {},
            affectedService: "billing",
            severity: "critical",
            durationSeconds: 300,
        };
        expect(outage.severity).toBe("critical");
    });
});
console.log();
// ======================================================
// RUNTIME TESTS
// ======================================================
describe("getHighPriorityEvents", () => {
    const runCases = [
        [
            [
                {
                    type: "error",
                    timestamp: 1291954900,
                    payload: "Minor timeout",
                    affectedService: "chat",
                    severity: "low",
                    code: 408,
                },
                {
                    type: "error",
                    timestamp: 1058510394,
                    payload: "Auth failure",
                    affectedService: "auth",
                    severity: "high",
                    code: 401,
                },
                {
                    type: "outage",
                    timestamp: 1291954900,
                    payload: {},
                    affectedService: "billing",
                    severity: "critical",
                    durationSeconds: 600,
                },
            ],
            [
                {
                    type: "error",
                    timestamp: 1058510394,
                    payload: "Auth failure",
                    affectedService: "auth",
                    severity: "high",
                    code: 401,
                },
                {
                    type: "outage",
                    timestamp: 1291954900,
                    payload: {},
                    affectedService: "billing",
                    severity: "critical",
                    durationSeconds: 600,
                },
            ],
        ],
    ];
    const submitCases = [
        [
            [
                {
                    type: "error",
                    timestamp: 1725707724,
                    payload: "Token expired",
                    affectedService: "api",
                    severity: "high",
                    code: 498,
                },
            ],
            [
                {
                    type: "error",
                    timestamp: 1725707724,
                    payload: "Token expired",
                    affectedService: "api",
                    severity: "high",
                    code: 498,
                },
            ],
        ],
    ];
    // Jest không có withSubmit → define local
    const withSubmit = false;
    const testCases = withSubmit ? runCases.concat(submitCases) : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const [input, expected] = testCases[i];
        console.log(`Num Input Events:           ${input.length}`);
        console.log(`Num Expected High/Critical: ${expected.length}`);
        console.log(`Num Actual High/Critical:   ${getHighPriorityEvents(input).length}`);
        it(`Returns ${expected.length} high-priority event(s)`, () => {
            const result = getHighPriorityEvents(input);
            expect(result).toEqual(expected);
        });
        console.log();
    }
    const numSkipped = submitCases.length - (withSubmit ? runCases.length : 0);
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map