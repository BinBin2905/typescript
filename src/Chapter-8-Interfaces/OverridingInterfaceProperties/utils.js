export function getHighPriorityEvents(events) {
    return events.filter((e) => e.severity === "high" || e.severity === "critical");
}
//# sourceMappingURL=utils.js.map