type HasText = {
  text: string;
};

export function summarizeFeedback<T extends HasText>(data: T[]): string[] {
  return transform(data, (data): string => data.text);
}

// don't touch below this line

function transform<T, R>(inputs: T[], fn: (item: T) => R): R[] {
  const result: R[] = [];
  for (const item of inputs) {
    result.push(fn(item));
  }
  return result;
}
