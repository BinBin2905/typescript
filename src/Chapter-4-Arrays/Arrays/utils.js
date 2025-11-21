export function averageScore(ratings) {
    if (ratings.length === 0)
        return 0;
    let total = 0;
    for (let num of ratings) {
        total += num;
    }
    return total / ratings.length;
}
//# sourceMappingURL=utils.js.map