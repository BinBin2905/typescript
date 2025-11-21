import type { SentimentString } from "./utils";

type Expect<T extends true> = T;
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y
  ? 1
  : 2
  ? true
  : false;

type Complaint = { angry: true; message: string };
type Praise = { angry: false; message: string };
type Inquiry = { message: string };

// Type-level tests — Jest không chạy, nhưng TSC sẽ kiểm tra
type _Test1 = Expect<Equal<SentimentString<Complaint>, "mad" | "furious">>;
type _Test2 = Expect<Equal<SentimentString<Praise>, "content" | "happy">>;
type _Test3 = Expect<Equal<SentimentString<Inquiry>, "content" | "happy">>;

// Chỉ để Jest không coi file này là empty test suite
describe("SentimentString Type Tests", () => {
  it("should compile successfully if all type tests pass", () => {
    expect(true).toBe(true);
  });
});
