import { updateEmploymentStatus, EmploymentStatus } from "./utils";

describe("Employment Status Update", () => {
  const runCases = [
    {
      status: "employed" as const,
      expected: "Employment status updated: employed",
    },
    {
      status: "unemployed" as const,
      expected: "Employment status updated: unemployed",
    },
    {
      // Should compile only if EmploymentStatus allows string
      status: "Boot.dev enjoyer",
      expected: "Employment status updated: Boot.dev enjoyer",
    },
  ];

  const submitCases = runCases.concat([
    {
      status: "student" as const,
      expected: "Employment status updated: student",
    },
    {
      status: "entrepreneur",
      expected: "Employment status updated: entrepreneur",
    },
  ]);

  // ❗ Jest does NOT import withSubmit — define it here
  const withSubmit = false;

  const testCases = withSubmit ? submitCases : runCases;

  for (let i = 0; i < testCases.length; i++) {
    const { status, expected } = testCases[i]!;

    it(`Test ${i}`, () => {
      const result = updateEmploymentStatus(status as EmploymentStatus);

      console.log(`Employment Status: ${status}`);
      console.log(`Expected: ${expected}`);
      console.log(`Result: ${result}`);

      expect(result).toBe(expected);
    });

    console.log("---------------------------------");
  }

  const numSkipped = submitCases.length - testCases.length;
  if (!withSubmit && numSkipped > 0) {
    console.log(`- Skip: ${numSkipped} test case(s) for submit`);
  }
});
