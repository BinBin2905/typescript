export type SupportBot = {
    id: string;
    name: string;
    status: string;
    language: string;
};
export type TextBot = SupportBot & {
    messageLog: string[];
    sendMessage(message: string): string;
};
export type VoiceBot = SupportBot & {
    callLog: string[];
    phoneNumber: string;
    dialNumber(phoneNumber: string): string;
};
//# sourceMappingURL=utils.d.ts.map