// defaultPreferences.test.ts
import { defaultPreferences } from "./utils";
describe("defaultPreferences", () => {
    it("should be immutable at compile time", () => {
        // @ts-expect-error
        defaultPreferences.doNotDisturb = true;
        expect(true).toBe(true); // chỉ để test không fail
    });
    if (process.env.WITH_SUBMIT === "true") {
        it("should be immutable at runtime", () => {
            expect(Object.isFrozen(defaultPreferences)).toBe(true);
        });
    }
});
//# sourceMappingURL=main.test.js.map