export type SentimentTag = {
    type: "positive" | "neutral" | "negative";
    score: number;
    flagged: boolean;
};
export type ChannelTag = {
    type: "chat" | "email" | "phone";
    receivedAt: string;
    verified: boolean;
};
export type ReviewMethod = "manual_review" | "auto_process";
export type TicketMetadata = {
    sentiment: SentimentTag;
    channel: ChannelTag;
};
export declare function getReviewMethod(metadata: TicketMetadata): ReviewMethod;
//# sourceMappingURL=utils.d.ts.map