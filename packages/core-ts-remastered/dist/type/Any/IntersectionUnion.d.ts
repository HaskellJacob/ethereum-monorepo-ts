import * as T from 'lib/Type';
type IntersectUnion<TUnion> = (TUnion extends T.Any ? (a: TUnion) => void : never) extends ((a: infer TIntersection) => void) ? TIntersection : never;
export { IntersectUnion };
