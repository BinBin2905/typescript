export type Mail = {
    from: string;
    to: string[];
    subject: string;
    body: string;
    urgent: boolean;
};
export declare function processMail(mail: Mail): string;
//# sourceMappingURL=utils.d.ts.map