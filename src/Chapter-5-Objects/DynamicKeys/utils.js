// don't touch below this line
export function setPreference(preferences, key, value) {
    const exists = key in preferences;
    preferences[key] = value;
    return exists;
}
//# sourceMappingURL=utils.js.map