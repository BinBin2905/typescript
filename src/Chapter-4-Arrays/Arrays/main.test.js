// averageScore.test.ts
import { averageScore } from "./utils";
describe("averageScore", () => {
    const runCases = [
        {
            ratings: [7, 11, 42],
            expected: 20,
        },
        {
            ratings: [17, 76, 17, 87, 18, 61],
            expected: 46,
        },
    ];
    const submitCases = runCases.concat([
        {
            ratings: [],
            expected: 0,
        },
        {
            ratings: [1111, 1337, 80085],
            expected: 27511,
        },
    ]);
    const withSubmit = false; // đổi thành true nếu muốn chạy cả submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { ratings, expected } = tc;
        it(`Test ${i}`, () => {
            const actual = averageScore(ratings);
            console.log("Ratings: ", ratings);
            console.log("Expected: ", expected);
            console.log("Actual:   ", actual);
            expect(actual).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Default behaviours check – when using submit logic", () => {
        // Đây chỉ là placeholder để đảm bảo block test này được chạy
        expect(typeof averageScore).toBe("function");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map