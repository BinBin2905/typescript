export const TWO_FACTOR = Symbol("twoFactor");
export const BIOMETRIC_LOCK = Symbol("biometricLock");
// don't touch above this line
export function isSecure(preferences) {
    if (preferences[BIOMETRIC_LOCK] || preferences[TWO_FACTOR]) {
        return true;
    }
    return false;
}
//# sourceMappingURL=utils.js.map