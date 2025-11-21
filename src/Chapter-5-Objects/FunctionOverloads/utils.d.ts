export type MailPreferences = {
    [key: PropertyKey]: boolean | string;
    doNotDisturb: boolean;
    outOfOffice: boolean;
};
export declare function configurePreferences(doNotDisturb: boolean, outOfOffice: boolean): MailPreferences;
//# sourceMappingURL=utils.d.ts.map