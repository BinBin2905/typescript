// ?
type JobQueue<T> = {
  push(job: T): void;
  next(): T | undefined;
};

// ?
export function runNext<T>(queue: JobQueue<T>): T | undefined {
  return queue.next();
}

export function createQueue<T>(): JobQueue<T> {
  const jobs: T[] = [];
  return {
    push(job) {
      jobs.push(job);
    },
    next() {
      return jobs.shift();
    },
  };
}
