export function summarizeFeedback(data) {
    return transform(data, (data) => data.text);
}
// don't touch below this line
function transform(inputs, fn) {
    const result = [];
    for (const item of inputs) {
        result.push(fn(item));
    }
    return result;
}
//# sourceMappingURL=utils.js.map