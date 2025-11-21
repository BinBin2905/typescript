function isModelSkippity(model) {
    return ("search" in model &&
        (model.version === "3.5" || model.version === "4" || model.version === "4s"));
}
function isModelJean(model) {
    return ("think" in model &&
        (model.version === "2" || model.version === "3" || model.version === "3.14"));
}
export function activateModel(model) {
    // ?
    if (isModelSkippity(model))
        return `Activated model Skippity version ${model.version} with searching ${model.search ? "enabled" : "disabled"}`;
    else
        return `Activated model Jean version ${model.version} with thinking ${model.think ? "enabled" : "disabled"}`;
}
//# sourceMappingURL=utils.js.map