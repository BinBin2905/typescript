export function resetForm(form) {
    // ?
    const result = {};
    for (const key in form)
        result[key] = null;
    return result;
}
//# sourceMappingURL=utils.js.map