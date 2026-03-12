import * as T from 'lib/Type'

/*type a = (
  (((a: 1) => void) | ((a: 2) => void)) extends ((a: infer T) => void) ?
  T : 
  never
);
type b<TUnion> = TUnion extends T.Any ? (a: TUnion) => void : never;
type c = b<3 | 2 | 1>*/

type IntersectUnion<
  TUnion
> =
  (TUnion extends T.Any ? (a: TUnion) => void : never) extends ((a: infer TIntersection) => void) ? 
  TIntersection : 
  never;

export {IntersectUnion}