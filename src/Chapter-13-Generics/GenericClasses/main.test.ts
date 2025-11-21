import { FeatureFlag } from "./utils";

describe("FeatureFlag", () => {
  type BG3Flag =
    | "enable_gale_romance"
    | "karlach_epilogue"
    | "exploding_barrel_mode";

  it("should report false for a flag that was never enabled", () => {
    const flags = new FeatureFlag<BG3Flag>();
    expect(flags.isEnabled("enable_gale_romance")).toBe(false);
  });

  it("should return true after enabling a flag", () => {
    const flags = new FeatureFlag<BG3Flag>();
    flags.enable("exploding_barrel_mode");
    expect(flags.isEnabled("exploding_barrel_mode")).toBe(true);
  });

  it("should support enabling multiple flags", () => {
    const flags = new FeatureFlag<BG3Flag>();
    flags.enable("karlach_epilogue");
    flags.enable("enable_gale_romance");

    expect(flags.isEnabled("karlach_epilogue")).toBe(true);
    expect(flags.isEnabled("enable_gale_romance")).toBe(true);
    expect(flags.isEnabled("exploding_barrel_mode")).toBe(false);
  });
});
