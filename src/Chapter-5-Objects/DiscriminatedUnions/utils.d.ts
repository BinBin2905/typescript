export type InternalAddress = {
    kind: "internal";
    firstName: string;
    lastName: string;
};
export type ExternalAddress = {
    kind: "external";
    username: string;
    domain: string;
};
export type Address = InternalAddress | ExternalAddress;
export declare function formatAddresses(addresses: Address[]): string;
//# sourceMappingURL=utils.d.ts.map