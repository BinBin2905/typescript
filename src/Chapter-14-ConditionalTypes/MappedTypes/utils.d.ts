export type Blank<T> = {
    [K in keyof T]: null;
};
export declare function resetForm<T>(form: T): Blank<T>;
//# sourceMappingURL=utils.d.ts.map