type Extract<T, U> = T extends U ? T : never;
type Exclude<T, U> = T extends U ? never : T;
type NonNullable<T> = T extends null | undefined ? never : T;

type IsAngry = "mad" | "furious";
type IsNotAngry = "content" | "happy";

export type SentimentString<T> = T extends { angry: true }
  ? IsAngry
  : IsNotAngry;
