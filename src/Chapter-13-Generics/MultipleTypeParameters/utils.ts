export function pair<A, B>(a: A[], b: B[]): [A, B][] {
  if (a.length < 1 || b.length < 1) return [];
  const outputs: [A, B][] = [];

  if (a.length > b.length) {
    for (let i = 0; i < b.length; i++) {
      let pair: [A, B] = [a[i]!, b[i]!];
      outputs.push(pair);
    }
  } else {
    for (let i = 0; i < a.length; i++) {
      let pair: [A, B] = [a[i]!, b[i]!];
      outputs.push(pair);
    }
  }

  return outputs;
}
