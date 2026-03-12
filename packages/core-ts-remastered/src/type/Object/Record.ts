import * as T from 'lib/type'

/**
 * Construct a type with a set of properties TKey of type TValue
 */
type Record<
  TKey extends T.Object.Key = T.Object.Key, 
  TValue = T.Any
> = {
  [K in TKey]: TValue;
};

export {Record}
export default Record;