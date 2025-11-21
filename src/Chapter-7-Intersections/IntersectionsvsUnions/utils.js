export function getTicketCount(user) {
    if (user.role === "agent") {
        return user.assignedTickets;
    }
    else if (user.role === "admin") {
        return user.assignedTickets;
    }
    return user.submittedTickets;
}
//# sourceMappingURL=utils.js.map