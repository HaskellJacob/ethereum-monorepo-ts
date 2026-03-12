import * as T from 'lib/Type'
import * as U from 'lib/Util'

let splitLast: (
  <TTuple extends T.Tuple>(tuple: TTuple) => 
  //[heads: T.Tuple.Pop<TTuple>, last: T.Tuple.Last<TTuple>]
  TTuple extends [...infer THeads, infer TLast] ? [heads: THeads, last: TLast] : never
);
splitLast = tuple => {
  if (tuple.length < 2) {
    throw new Error(`The length of tuple needs to be at least 2.`);
  }
  return U.placeholder([tuple.slice(0, tuple.length - 1), tuple[tuple.length - 1]]);
};

export {splitLast}