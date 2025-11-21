type JobQueue<T> = {
    push(job: T): void;
    next(): T | undefined;
};
export declare function runNext<T>(queue: JobQueue<T>): T | undefined;
export declare function createQueue<T>(): JobQueue<T>;
export {};
//# sourceMappingURL=utils.d.ts.map