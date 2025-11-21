type IsAngry = "mad" | "furious";
type IsNotAngry = "content" | "happy";
export type SentimentString<T> = T extends {
    angry: true;
} ? IsAngry : IsNotAngry;
export {};
//# sourceMappingURL=utils.d.ts.map