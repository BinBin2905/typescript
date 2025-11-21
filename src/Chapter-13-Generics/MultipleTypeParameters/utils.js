export function pair(a, b) {
    if (a.length < 1 || b.length < 1)
        return [];
    const outputs = [];
    if (a.length > b.length) {
        for (let i = 0; i < b.length; i++) {
            let pair = [a[i], b[i]];
            outputs.push(pair);
        }
    }
    else {
        for (let i = 0; i < a.length; i++) {
            let pair = [a[i], b[i]];
            outputs.push(pair);
        }
    }
    return outputs;
}
//# sourceMappingURL=utils.js.map