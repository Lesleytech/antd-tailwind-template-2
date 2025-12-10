export {};

declare global {
  type Nullable<T> = T | null;
  type NestedArray<T> = T[][];
  type ArrayElement<T> = T extends Array<infer U> ? U : never;
}
