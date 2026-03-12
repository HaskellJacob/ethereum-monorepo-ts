import * as T from 'lib/Type'

type IntersectUnion<TUnion extends T.Any> = (
  (TUnion extends any ? (a: TUnion) => void : never) extends ((a: infer TIntersection) => void) ? TIntersection : never
);

export {IntersectUnion}