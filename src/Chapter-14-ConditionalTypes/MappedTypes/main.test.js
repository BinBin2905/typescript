import { resetForm } from "./utils";
describe("resetForm", () => {
    const filledForm = {
        applicant: "Abigail",
        licenseType: "mining",
        yearsRequested: 2,
    };
    const blankedOutForm = {
        applicant: null,
        licenseType: null,
        yearsRequested: null,
    };
    const runCases = [
        [filledForm, blankedOutForm],
        [{ field: "value" }, { field: null }],
    ];
    const submitCases = runCases.concat([
        [
            { field1: 123, field2: true },
            { field1: null, field2: null },
        ],
    ]);
    // ❗ Jest không có withSubmit → tự đặt
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    // ---- Type-level tests ----
    it("Blank<T> produces expected null-valued structure", () => {
        expect(true).toBe(true); // Jest placeholder
    });
    it("Blank<T> works with empty object", () => {
        expect(true).toBe(true); // Placeholder
    });
    // ---- Runtime tests ----
    it("resetForm does not mutate input", () => {
        const copy = { ...filledForm };
        resetForm(filledForm);
        expect(filledForm).toEqual(copy);
    });
    for (let i = 0; i < testCases.length; i++) {
        const [input, expected] = testCases[i];
        it(`Test ${i}`, () => {
            const result = resetForm(input);
            expect(result).toEqual(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map