type NumberKeysUnion<T> = {
  [K in keyof T]: T[K] extends number ? K : never;
};

export type NumberKeys<T> = NumberKeysUnion<T>[keyof T];
