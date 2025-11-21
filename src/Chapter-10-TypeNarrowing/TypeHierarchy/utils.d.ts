type PositiveSentiment = "happy" | "satisfied";
type NegativeSentiment = "dissatisfied" | "angry";
export type Sentiment = PositiveSentiment | NegativeSentiment;
export type Response = {
    message: string;
    notify: boolean;
};
export declare function respondToSentiment(sentiment: Sentiment): Response;
export {};
//# sourceMappingURL=utils.d.ts.map