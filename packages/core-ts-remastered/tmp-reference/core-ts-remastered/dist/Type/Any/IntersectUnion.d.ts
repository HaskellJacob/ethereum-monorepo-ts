import { Any } from 'lib/Type/Any';
declare type IntersectUnion<TUnion extends Any> = ((TUnion extends any ? (a: TUnion) => void : never) extends ((a: infer TIntersection) => void) ? TIntersection : never);
export { IntersectUnion };
