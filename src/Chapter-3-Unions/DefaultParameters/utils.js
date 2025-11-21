export function getTicketInfo(id) {
    // ?
    if (typeof id === "string")
        id = parseInt(id.split("-")[1], 10);
    return `Processing ticket: ${id}`;
}
//# sourceMappingURL=utils.js.map