import type { NumberKeys } from "./utils";

type Expect<T extends true> = T;
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y
  ? 1
  : 2
  ? true
  : false;

describe("NumberKeys type tests", () => {
  it("_Test1", () => {
    type _Test = Expect<
      Equal<
        NumberKeys<{
          score: number;
          label: string;
          confidence: number;
          active: boolean;
        }>,
        "score" | "confidence"
      >
    >;
    expect(true).toBe(true);
  });

  it("_Test2", () => {
    type _Test = Expect<Equal<NumberKeys<{}>, never>>;
    expect(true).toBe(true);
  });

  it("_Test3", () => {
    type _Test = Expect<
      Equal<NumberKeys<{ one: number; two: string; three: boolean }>, "one">
    >;
    expect(true).toBe(true);
  });

  it("_Test4", () => {
    type _Test = Expect<
      Equal<NumberKeys<{ a: string; b: boolean; c: () => void }>, never>
    >;
    expect(true).toBe(true);
  });
});
