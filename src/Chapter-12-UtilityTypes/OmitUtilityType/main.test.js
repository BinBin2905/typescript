import { stripID } from "./utils";
describe("Omit Utility Type", () => {
    const user = {
        id: "394",
        name: "Jack",
        email: "jack@gmail.com",
        age: 20,
    };
    const strippedID = stripID(user);
    const runTests = [
        {
            test: "name",
            expected: true,
        },
        {
            test: "email",
            expected: true,
        },
    ];
    const submitTests = runTests.concat([
        {
            test: "age",
            expected: true,
        },
        {
            test: "id",
            expected: false,
        },
    ]);
    // ❗ Jest không có withSubmit → tự bật/tắt tại đây
    const withSubmit = false;
    const tests = withSubmit ? submitTests : runTests;
    for (let i = 0; i < tests.length; i++) {
        const { test, expected } = tests[i];
        it(`Test ${i}`, () => {
            expect(test in strippedID).toBe(expected);
        });
    }
    const numSkipped = submitTests.length - tests.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map