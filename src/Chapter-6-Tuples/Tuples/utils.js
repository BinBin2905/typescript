export function createTicket(prevTicket, comment) {
    return [prevTicket + 1, comment, comment.toLowerCase().includes("critical")];
}
//# sourceMappingURL=utils.js.map