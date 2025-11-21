export type Address = {
    name: string;
    domain: string;
};
export type Mail = {
    from: Address;
    to: Address[];
    subject: string;
    body: string;
    urgent: boolean;
    cc?: Address[];
};
export declare function processMail(mail: Mail): string;
//# sourceMappingURL=utils.d.ts.map