import type { Blank } from "./utils";
import { resetForm } from "./utils";

type Expect<T extends true> = T;
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y
  ? 1
  : 2
  ? true
  : false;

describe("resetForm", () => {
  type PermitForm = {
    applicant: string;
    licenseType: "farming" | "fishing" | "mining";
    yearsRequested: number;
  };

  type ExpectedBlank = {
    applicant: null;
    licenseType: null;
    yearsRequested: null;
  };

  const filledForm: PermitForm = {
    applicant: "Abigail",
    licenseType: "mining",
    yearsRequested: 2,
  };

  const blankedOutForm: ExpectedBlank = {
    applicant: null,
    licenseType: null,
    yearsRequested: null,
  };

  const runCases: [any, any][] = [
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
    type _Test = Expect<Equal<Blank<PermitForm>, ExpectedBlank>>;
    expect(true).toBe(true); // Jest placeholder
  });

  it("Blank<T> works with empty object", () => {
    type _Test = Expect<Equal<Blank<{}>, {}>>;
    expect(true).toBe(true); // Placeholder
  });

  // ---- Runtime tests ----
  it("resetForm does not mutate input", () => {
    const copy = { ...filledForm };
    resetForm(filledForm);
    expect(filledForm).toEqual(copy);
  });

  for (let i = 0; i < testCases.length; i++) {
    const [input, expected] = testCases[i]!;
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
