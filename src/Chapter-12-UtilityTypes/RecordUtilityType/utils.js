const waitingMessage = "Awaiting prompt";
const thinkingMessage = "Cooking";
const respondingMessage = "Sending response";
export function getStatusMessage(status) {
    const map = {
        waiting: waitingMessage,
        thinking: thinkingMessage,
        responding: respondingMessage,
    };
    return map[status];
}
//# sourceMappingURL=utils.js.map