export type Blank<T> = {
  // ?
  [K in keyof T]: null;
};

export function resetForm<T>(form: T): Blank<T> {
  // ?
  const result = {} as Blank<T>;

  for (const key in form) result[key] = null;

  return result;
}
