import * as T from 'lib/type'

type Size<
  TTuple extends T.Tuple
> = TTuple['length'];

export {Size}