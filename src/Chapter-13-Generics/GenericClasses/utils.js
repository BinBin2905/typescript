export class FeatureFlag {
    #flags;
    constructor() {
        // ?
        this.#flags = new Set();
    }
    enable(flag) {
        // ?
        this.#flags.add(flag);
    }
    isEnabled(flag) {
        // ?
        return this.#flags.has(flag);
    }
}
//# sourceMappingURL=utils.js.map