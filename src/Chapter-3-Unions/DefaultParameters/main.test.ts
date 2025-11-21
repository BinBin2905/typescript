import { getTicketInfo } from "./utils";

type Expect<T extends true> = T;
type Extends<A, B> = A extends B ? true : false;
type NotAny<T> = 0 extends 1 & T ? false : true;
type IsUnion<T, U extends T = T> = boolean extends (
  T extends any ? (U extends T ? false : true) : never
)
  ? true
  : false;

describe("getTicketInfo", () => {
  // Test các case chính
  const runCases = [
    {
      id: 42,
      expected: "Processing ticket: 42",
    },
    {
      id: "SUPPORT-123",
      expected: "Processing ticket: 123",
    },
  ];

  const submitCases = runCases.concat([
    {
      id: 9999,
      expected: "Processing ticket: 9999",
    },
    {
      id: "BACKEND-986",
      expected: "Processing ticket: 986",
    },
  ]);

  it("Function parameter must be a union type of string | number", () => {
    type GetTicketInfoParam = Parameters<typeof getTicketInfo>[0];
    type NotAnyTest = Expect<NotAny<GetTicketInfoParam>>;
    type IsUnionTest = Expect<IsUnion<GetTicketInfoParam>>;
    type ContainsStringAndNumber = Expect<
      Extends<string, GetTicketInfoParam> & Extends<number, GetTicketInfoParam>
    >;
    type RejectsOtherTypes = Expect<
      Extends<boolean extends GetTicketInfoParam ? true : false, false>
    >;

    // Nếu TypeScript kiểm tra không lỗi => passed
    console.log("✓ Type check passed: proper union type is used");
  });

  const withSubmit = false; // hoặc true nếu bạn muốn chạy submitCases
  const testCases = withSubmit ? submitCases : runCases;

  testCases.forEach((tc, i) => {
    const { id, expected } = tc;
    it(`Test ${i}: getTicketInfo(${JSON.stringify(id)})`, () => {
      const result = getTicketInfo(id as any);
      expect(result).toBe(expected);
    });
  });

  if (!withSubmit) {
    const numSkipped = submitCases.length - runCases.length;
    if (numSkipped > 0) {
      console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
  }
});
