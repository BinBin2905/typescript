export function formatTicket(ticket) {
    const [id, comment, label] = ticket;
    return `#${id} ${label ? `${comment} [${label}]` : comment}`;
}
//# sourceMappingURL=utils.js.map