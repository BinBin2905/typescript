export function getReviewMethod(metadata) {
    const needsReview = metadata.sentiment.flagged ||
        !metadata.channel.verified ||
        metadata.channel.type === "phone";
    return needsReview ? "manual_review" : "auto_process";
}
//# sourceMappingURL=utils.js.map