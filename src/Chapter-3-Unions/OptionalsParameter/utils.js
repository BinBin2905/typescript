export function estimateResponseTime(promptLength = 100, modelType = "text") {
    // ?
    let time = 0;
    switch (modelType) {
        case "text":
            time = 2 + 0.01 * promptLength;
            break;
        case "image":
            time = 5 + 0.02 * promptLength;
            break;
        case "code":
            time = 3 + 0.05 * promptLength;
            break;
        default:
            break;
    }
    return Math.round(time);
}
//# sourceMappingURL=utils.js.map