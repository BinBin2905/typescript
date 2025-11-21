import { getSessionDuration } from "./utils";
describe("UserFeedback and SupportSession interfaces", () => {
    it("SupportSession.feedback should be of type UserFeedback", () => {
    });
    it("SupportSession must be an interface", () => {
    });
    console.log();
});
describe("getSessionDuration", () => {
    const runCases = [
        [
            {
                id: "sess_001",
                startedAt: 1700000000,
                endedAt: 1700000450,
                feedback: {
                    rating: 5,
                    comment: "Boots cast a spell on me!",
                },
            },
            450,
        ],
        [
            {
                id: "sess_002",
                startedAt: 1697563200,
                endedAt: 1697564100,
                feedback: {
                    rating: 3,
                    comment: "Okay experience.",
                },
            },
            900,
        ],
    ];
    const submitCases = [
        [
            {
                id: "sess_999",
                startedAt: 1698912000,
                endedAt: 1698912600,
                feedback: {
                    rating: 4,
                    comment: "Pretty good overall.",
                },
            },
            600,
        ],
    ];
    // Jest không có withSubmit → bạn tự bật/tắt
    const withSubmit = false;
    it("Should take SupportSession as a parameter", () => {
    });
    let testCases = withSubmit ? runCases.concat(submitCases) : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const [input, expected] = testCases[i];
        console.log(`Session ID: ${input.id}`);
        console.log(`Started At: ${input.startedAt}`);
        console.log(`Ended At:   ${input.endedAt}`);
        console.log(`Expected Duration: ${expected} seconds`);
        console.log(`Actual Duration:   ${getSessionDuration(input)} seconds`);
        it(`Returns ${expected} seconds for session "${input.id}"`, () => {
            const result = getSessionDuration(input);
            expect(result).toBe(expected);
        });
        console.log();
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map