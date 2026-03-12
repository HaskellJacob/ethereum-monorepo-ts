type Cast<T, U> = U extends T ? U : T;

type PickUnion<A, B extends A> = B;

type Extend<T, U extends T> = U;

type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends ((k: infer I) => void) ? I : never;

type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any

export {
  Cast,
  PickUnion,
  Extend,
  UnionToIntersection,
  ReturnType,
}