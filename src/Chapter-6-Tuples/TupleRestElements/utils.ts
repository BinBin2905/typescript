export function tokenize(input: string): [number, ...string[]] {
  const inputArr = input.split(" ");
  return [inputArr.length / 100, ...inputArr];
}
