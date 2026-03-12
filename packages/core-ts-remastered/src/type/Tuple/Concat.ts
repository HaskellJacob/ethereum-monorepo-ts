import * as T from 'lib/type'

type Concat<
  Ts0 extends T.Tuple, 
  Ts1 extends T.Tuple
> = T.Tuple<[...Ts0, ...Ts1]>;

export {Concat}
export default Concat;