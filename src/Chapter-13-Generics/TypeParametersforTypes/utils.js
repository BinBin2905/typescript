// ?
export function runNext(queue) {
    return queue.next();
}
export function createQueue() {
    const jobs = [];
    return {
        push(job) {
            jobs.push(job);
        },
        next() {
            return jobs.shift();
        },
    };
}
//# sourceMappingURL=utils.js.map