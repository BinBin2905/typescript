export declare const TWO_FACTOR: unique symbol;
export declare const BIOMETRIC_LOCK: unique symbol;
export type MailPreferences = {
    [key: PropertyKey]: boolean | string;
    doNotDisturb: boolean;
    outOfOffice: boolean;
    [TWO_FACTOR]: boolean;
    [BIOMETRIC_LOCK]: boolean;
};
export declare function isSecure(preferences: MailPreferences): boolean;
//# sourceMappingURL=utils.d.ts.map