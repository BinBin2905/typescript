export type InputTypeOf<T> = T extends (...args: [infer P]) => any
  ? P
  : unknown;
