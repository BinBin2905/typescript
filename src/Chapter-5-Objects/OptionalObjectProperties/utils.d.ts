export type Mail = {
    from: string;
    to: string[];
    subject: string;
    body: string;
    urgent: boolean;
    cc?: string[];
};
export declare function processMail(mail: Mail): string;
//# sourceMappingURL=utils.d.ts.map