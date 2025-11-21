export interface Message {
    id: string;
    sender: string;
    recipient: string;
    timestamp: number;
}
export interface TextMessage extends Message {
    text: string;
    carrier: string;
}
export interface EmailMessage extends Message {
    subject: string;
    body: string;
}
export declare function getEmailDescription(email: EmailMessage): string;
export declare function getTextMessageDescription(text: TextMessage): string;
//# sourceMappingURL=utils.d.ts.map