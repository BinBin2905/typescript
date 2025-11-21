export function calculateApiCost(numReqs, tier) {
    // ?
    let total = 0;
    if (tier === "pro")
        total = numReqs * 0.05;
    else if (tier === "enterprise")
        total = numReqs * 0.03;
    else
        total = numReqs * 0.1;
    return total;
}
//# sourceMappingURL=utils.js.map