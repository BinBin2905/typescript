// collectSupportData.test.ts
import { collectSupportData } from "./utils";
describe("collectSupportData", () => {
    const runCases = [
        {
            id: 1984,
            resolved: true,
            expected: ["Support session started", 1984, true],
        },
        {
            id: 1138,
            resolved: false,
            expected: ["Support session started", 1138, false],
        },
    ];
    const submitCases = runCases.concat([
        {
            id: 2001,
            resolved: true,
            expected: ["Support session started", 2001, true],
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { id, resolved, expected } = tc;
        it(`Test ${i}: collectSupportData(${id}, ${resolved})`, () => {
            const actual = collectSupportData(id, resolved);
            console.log("Inputs:");
            console.log(`- Ticket ID: ${id}`);
            console.log(`- Resolved: ${resolved}`);
            console.log("Expected:");
            expected.forEach((item) => {
                console.log(` - ${item} (${typeof item})`);
            });
            console.log("Actual:");
            actual.forEach((item) => {
                console.log(` - ${item} (${typeof item})`);
            });
            expect(actual).toEqual(expected);
        });
        console.log("---------------------------------");
    });
    it("Type-check placeholder: collects support data correctly", () => {
        const result = collectSupportData(0, false);
        expect(Array.isArray(result)).toBe(true);
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map