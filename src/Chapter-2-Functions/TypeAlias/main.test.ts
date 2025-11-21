import { greetCustomer, farewellCustomer, SupportResponse } from "./utils";

type ExpectedReturnType = string;
type FunctionReturnType = ReturnType<
  typeof greetCustomer | typeof farewellCustomer
>;

describe("Support.ai Chat Functions with Type Alias", () => {
  const runCases = [
    {
      functionCalled: "greet",
      name: "Lopen",
      expected:
        "Hello Lopen, welcome to Support.ai! How can I assist you today?",
    },
    {
      functionCalled: "farewell",
      name: "Kaladin",
      expected: "Goodbye Kaladin, have a great day!",
    },
  ];

  const submitCases = runCases.concat([
    {
      functionCalled: "greet",
      name: "Dalinar",
      expected:
        "Hello Dalinar, welcome to Support.ai! How can I assist you today?",
    },
    {
      functionCalled: "farewell",
      name: "Darrow",
      expected: "Goodbye Darrow, have a great day!",
    },
  ]);

  const withSubmit = false; // hoặc true nếu bạn muốn chạy submitCases
  const testCases = withSubmit ? submitCases : runCases;

  testCases.forEach((tc, i) => {
    const { functionCalled, name, expected } = tc;
    it(`Test ${i}: ${functionCalled}("${name}") should return the expected message`, () => {
      let result: string;
      if (functionCalled === "greet") {
        result = greetCustomer(name);
      } else {
        result = farewellCustomer(name);
      }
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
