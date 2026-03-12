import * as T from '@jacob-haskell-curry/core/type'

let abs: (a: T.Number) => T.Number;
abs = a => a < 0 ? -a : a;

export {abs}
export default abs;