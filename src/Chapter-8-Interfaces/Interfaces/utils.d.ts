export interface UserFeedback {
    rating: number;
    comment: string;
}
export interface SupportSession {
    id: string;
    startedAt: number;
    endedAt: number;
    feedback: UserFeedback;
}
export declare function getSessionDuration(session: SupportSession): number;
//# sourceMappingURL=utils.d.ts.map