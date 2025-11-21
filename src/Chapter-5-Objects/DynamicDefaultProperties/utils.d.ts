export type MailPreferences = {
    [key: string]: boolean | string;
    doNotDisturb: boolean;
    outOfOffice: boolean;
};
export declare function canContact(preferences: MailPreferences): boolean;
//# sourceMappingURL=utils.d.ts.map