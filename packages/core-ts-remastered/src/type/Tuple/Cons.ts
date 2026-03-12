import * as T from 'lib/type'

type Cons<
  H, 
  T
> =
  T extends T.Tuple ?
  ((h: H, ...t: T) => void) extends ((...r: infer R) => void) ? R : never
  : never;

export {Cons}
export default Cons;