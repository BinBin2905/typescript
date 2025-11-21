export function interpolateComment(id, comment, comments) {
    for (let i = 0; i < comments.length; i++) {
        if (comments[i] == id) {
            comments[i] = comment;
            return;
        }
    }
}
//# sourceMappingURL=utils.js.map