// Do not touch below this line
export function configurePreferences(doNotDisturb, outOfOffice, useSystemTheme, theme) {
    if (typeof outOfOffice === "string") {
        return {
            doNotDisturb: false,
            outOfOffice: false,
            useSystemTheme: doNotDisturb,
            theme: outOfOffice,
        };
    }
    else if (useSystemTheme !== undefined && theme !== undefined) {
        return {
            doNotDisturb: doNotDisturb,
            outOfOffice: outOfOffice,
            useSystemTheme: useSystemTheme,
            theme: theme,
        };
    }
    else {
        return {
            doNotDisturb: doNotDisturb,
            outOfOffice: outOfOffice,
        };
    }
}
//# sourceMappingURL=utils.js.map