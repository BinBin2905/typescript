type ModelSkippity = {
    version: "3.5" | "4" | "4s";
    search: boolean;
};
type ModelJean = {
    version: "2" | "3" | "3.14";
    think: boolean;
};
export type Model = ModelSkippity | ModelJean;
export declare function activateModel(model: Model): string;
export {};
//# sourceMappingURL=utils.d.ts.map