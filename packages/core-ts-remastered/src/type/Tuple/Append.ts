import * as T from 'lib/type'

type Append<
  Ts extends T.Tuple, 
  T
> = T.Tuple<[...Ts, T]>;

export {Append}
export default Append;