import * as T from 'lib/Type';
declare let splitLast: (<TTuple extends T.Tuple>(tuple: TTuple) => TTuple extends [...infer THeads, infer TLast] ? [heads: THeads, last: TLast] : never);
export { splitLast };
