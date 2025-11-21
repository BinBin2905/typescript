// interpolateComment.test.ts
import { interpolateComment } from "./utils";
describe("interpolateComment", () => {
    const runCases = [
        {
            id: 418,
            comment: "Refresh token is missing",
            comments: ["salmon discount code", 418, "I can't remember my email", 420],
            expected: [
                "salmon discount code",
                "Refresh token is missing",
                "I can't remember my email",
                420,
            ],
        },
        {
            id: 42,
            comment: "will gippity be my gf?",
            comments: ["add scarlett johansson voice option", "it's not its", 42],
            expected: [
                "add scarlett johansson voice option",
                "it's not its",
                "will gippity be my gf?",
            ],
        },
    ];
    const submitCases = runCases.concat([
        {
            id: 0,
            comment: "Database is encrypted",
            comments: [
                "How can I pay with my archmage coin?",
                79,
                "the wizard bear isn't wearing pants",
                81,
            ],
            expected: [
                "How can I pay with my archmage coin?",
                "Database is encrypted",
                "the wizard bear isn't wearing pants",
                81,
            ],
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { id, comment, comments, expected } = tc;
        it(`Combined Test ${i}: interpolateComment(${id}, "${comment}", [...])`, () => {
            // Clone array if you don’t want original mutated, else it mutates in place
            const commentsCopy = [...comments];
            interpolateComment(id, comment, commentsCopy);
            console.log("Inputs:");
            console.log("- Id: ", id);
            console.log("- Comment: ", comment);
            console.log("- Comments before: ", comments);
            console.log("Expected:");
            expected.forEach((item) => console.log("  -", item));
            console.log("Actual:");
            commentsCopy.forEach((item) => console.log("  -", item));
            expect(commentsCopy).toEqual(expected);
        });
        console.log("---------------------------------");
    });
    it("Type check: function handles arrays and mutation correctly", () => {
        // Đây chỉ là placeholder test để khẳng định chức năng
        expect(typeof interpolateComment).toBe("function");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map